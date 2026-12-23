import JSZip from 'jszip';
import { APP_SPECS } from '../data/iconCatalog';
import { svgElementToPngBlob } from '../components/IconArtwork';
import { svgStringToPngBlob } from './proceduralFoscoIcon';
import { CRAFTED_FOSCO_ICONS } from './craftedFoscoIcons';

export interface BaseAppRecord {
  name: string;
  resourceName: string;
  pngFilename: string;
  packageName: string;
  components: string[];
  isManualPending: boolean;
}

export interface ParsedBaseMapping {
  allApps: BaseAppRecord[];
  automaticApps: BaseAppRecord[];
  manualSkippedCount: number;
  totalComponents: number;
  handcraftedMatchedCount: number;
  generatedExtraCount: number;
}

function sanitizeResourceName(raw: string, fallbackPkg: string, idx: number): string {
  const cleaned = raw
    .replace(/\.png$/i, '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9_]+/g, '_')
    .replace(/^_+|_+$/g, '');
  if (cleaned) {
    return /^[0-9]/.test(cleaned) ? `ic_${cleaned}` : cleaned;
  }
  const pkgClean = fallbackPkg
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return pkgClean ? `ic_${pkgClean}` : `ic_app_${idx + 1}`;
}

/**
 * Lê o JSON oficial Base-236-apps-GO-Launcher.json e extrai TODOS os apps
 * e ComponentInfo exatos, sem inventar atividades para itens manuais pendentes.
 */
export function parseOfficialBaseJson(rawText: string): ParsedBaseMapping {
  const data = JSON.parse(rawText) as Record<string, unknown>;
  const rawApps = (
    Array.isArray(data.apps)
      ? data.apps
      : Array.isArray(data.items)
        ? data.items
        : Array.isArray(data.entries)
          ? data.entries
          : Array.isArray(data)
            ? (data as unknown[])
            : []
  ) as Array<Record<string, unknown>>;

  const allApps: BaseAppRecord[] = [];
  const automaticApps: BaseAppRecord[] = [];
  let manualSkippedCount = 0;
  let totalComponents = 0;

  rawApps.forEach((entry, idx) => {
    const status = String(
      entry.status ?? entry.mode ?? entry.mappingStatus ?? ''
    ).toLowerCase();
    const isManual = status.includes('manual') || status.includes('pending');

    const pkg = String(entry.packageName ?? entry.package ?? '').trim();
    const name = String(
      entry.appName ?? entry.label ?? entry.name ?? pkg ?? `App ${idx + 1}`
    ).trim();

    const rawRes = String(
      entry.resourceName ??
        entry.resource ??
        entry.drawable ??
        entry.pngFilename ??
        name
    ).trim();
    const resourceName = sanitizeResourceName(rawRes, pkg, idx);
    const pngFilename = `${resourceName}.png`;

    const rawComps = Array.isArray(entry.components)
      ? entry.components
      : Array.isArray(entry.componentInfos)
        ? entry.componentInfos
        : Array.isArray(entry.activities)
          ? entry.activities
          : [];

    const comps: string[] = [];
    for (const c of rawComps) {
      if (typeof c === 'string' && c.trim()) {
        const s = c.trim();
        comps.push(
          s.startsWith('ComponentInfo{')
            ? s
            : pkg && !s.includes('/')
              ? `ComponentInfo{${pkg}/${s}}`
              : `ComponentInfo{${s}}`
        );
      } else if (c && typeof c === 'object') {
        const obj = c as Record<string, unknown>;
        const direct = String(
          obj.componentInfo ?? obj.component ?? obj.value ?? ''
        ).trim();
        const act = String(obj.activity ?? obj.className ?? obj.name ?? '').trim();
        const cPkg = String(obj.packageName ?? pkg).trim();
        if (direct) {
          comps.push(
            direct.startsWith('ComponentInfo{')
              ? direct
              : `ComponentInfo{${direct}}`
          );
        } else if (cPkg && act) {
          comps.push(`ComponentInfo{${cPkg}/${act}}`);
        }
      }
    }

    const uniqueComps = Array.from(new Set(comps));
    const rec: BaseAppRecord = {
      name,
      resourceName,
      pngFilename,
      packageName: pkg,
      components: uniqueComps,
      isManualPending: isManual || uniqueComps.length === 0,
    };

    allApps.push(rec);
    if (rec.isManualPending) {
      manualSkippedCount += 1;
    } else {
      automaticApps.push(rec);
      totalComponents += uniqueComps.length;
    }
  });

  const handcraftedByRes = new Set(APP_SPECS.map((s) => s.resourceName));
  const handcraftedByPkg = new Set(APP_SPECS.map((s) => s.packageName));
  const craftedExtraRes = new Set(Object.keys(CRAFTED_FOSCO_ICONS));

  let handcraftedMatchedCount = 0;
  for (const app of automaticApps) {
    if (
      handcraftedByRes.has(app.resourceName) ||
      craftedExtraRes.has(app.resourceName) ||
      (app.packageName && handcraftedByPkg.has(app.packageName))
    ) {
      handcraftedMatchedCount += 1;
    }
  }

  return {
    allApps,
    automaticApps,
    manualSkippedCount,
    totalComponents,
    handcraftedMatchedCount,
    generatedExtraCount: 0,
  };
}

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildAppFilterXml(
  mapping: ParsedBaseMapping | null,
  includedResNames: Set<string>
): string {
  const lines: string[] = [
    '<?xml version="1.0" encoding="utf-8"?>',
    '<resources>',
    '    <!-- Modo curado (somente ícones artesanais): sem iconback, iconmask, iconupon ou scale global -->',
    '    <!-- Apps fora desta lista permanecem 100% com o ícone original do sistema -->',
  ];

  if (mapping && mapping.automaticApps.length > 0) {
    for (const app of mapping.automaticApps) {
      if (!includedResNames.has(app.resourceName)) continue;
      lines.push(`    <!-- ${xmlEscape(app.name)} -->`);
      for (const comp of app.components) {
        lines.push(
          `    <item component="${xmlEscape(comp)}" drawable="${xmlEscape(app.resourceName)}" />`
        );
      }
    }
  } else {
    lines.push(
      '    <!-- Importe seu Base-236-apps-GO-Launcher.json no exportador web para mapear os ComponentInfo exatos dos ícones artesanais -->'
    );
    for (const app of APP_SPECS) {
      lines.push(
        `    <!-- ${xmlEscape(app.name)}: package=${xmlEscape(app.packageName)} drawable=${xmlEscape(app.resourceName)} -->`
      );
    }
  }

  lines.push('</resources>');
  return lines.join('\n');
}

function buildDrawableXml(resourceNames: string[]): string {
  const lines: string[] = [
    '<?xml version="1.0" encoding="utf-8"?>',
    '<resources>',
    '    <version>1</version>',
    '    <category title="Vidro Fosco" />',
  ];
  for (const resName of Array.from(new Set(resourceNames))) {
    lines.push(`    <item drawable="${xmlEscape(resName)}" />`);
  }
  lines.push('</resources>');
  return lines.join('\n');
}

function buildManifestXml(): string {
  return `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <!-- Obrigatório no Android 11–16 para enxergar o GO Launcher -->
    <queries>
        <package android:name="com.gau.go.launcherex" />
        <intent>
            <action android:name="com.gau.go.launcherex.theme" />
        </intent>
        <intent>
            <action android:name="org.adw.launcher.THEMES" />
        </intent>
    </queries>

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:supportsRtl="true"
        android:theme="@style/Theme.TracoIconPack">

        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:label="@string/app_name">

            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>

            <!-- Descoberta pelo GO Launcher 3.42 -->
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <action android:name="com.gau.go.launcherex.theme" />
                <category android:name="android.intent.category.DEFAULT" />
            </intent-filter>

            <!-- Compatibilidade com seletores padrão de pacotes de ícones -->
            <intent-filter>
                <action android:name="org.adw.launcher.THEMES" />
                <category android:name="android.intent.category.DEFAULT" />
            </intent-filter>
            <intent-filter>
                <action android:name="org.adw.launcher.icons.ACTION_PICK_ICON" />
                <category android:name="android.intent.category.DEFAULT" />
            </intent-filter>
        </activity>
    </application>
</manifest>
`;
}

function buildMainActivityKt(iconCount: number): string {
  return `package com.traco.iconpack

import android.app.Activity
import android.os.Bundle
import android.widget.Button
import android.widget.TextView
import android.widget.Toast

class MainActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        val status = findViewById<TextView>(R.id.tvStatus)
        val btnApply = findViewById<Button>(R.id.btnApplyGo)

        val goInstalled = GoLauncherApplier.isGoLauncherInstalled(this)
        status.text = if (goInstalled) {
            "GO Launcher detectado · ${iconCount} ícones Vidro Fosco prontos"
        } else {
            "GO Launcher (com.gau.go.launcherex) não detectado · ${iconCount} ícones prontos"
        }

        btnApply.setOnClickListener {
            val opened = GoLauncherApplier.applyToGoLauncher(this)
            if (opened) {
                Toast.makeText(
                    this,
                    "Abrindo GO Launcher. Se não trocar sozinho, vá em Temas > Instalados.",
                    Toast.LENGTH_LONG
                ).show()
            } else {
                Toast.makeText(
                    this,
                    "Instale ou verifique o GO Launcher 3.42 no aparelho.",
                    Toast.LENGTH_LONG
                ).show()
            }
        }
    }
}
`;
}

function buildGoLauncherApplierKt(): string {
  return `package com.traco.iconpack

import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent

object GoLauncherApplier {
    private const val GO_PACKAGE = "com.gau.go.launcherex"

    fun isGoLauncherInstalled(context: Context): Boolean {
        return context.packageManager.getLaunchIntentForPackage(GO_PACKAGE) != null
    }

    fun applyToGoLauncher(context: Context): Boolean {
        val launchIntent = context.packageManager.getLaunchIntentForPackage(GO_PACKAGE)
            ?: return false

        try {
            val broadcast = Intent("com.gau.go.launcherex.ACTION_APPLY_THEME").apply {
                setPackage(GO_PACKAGE)
                putExtra("packageName", context.packageName)
                putExtra("theme_package", context.packageName)
            }
            context.sendBroadcast(broadcast)
        } catch (_: Exception) {
            // GO Launcher 3.42 no Android 16 pode ignorar broadcasts legados
        }

        return try {
            launchIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            context.startActivity(launchIntent)
            true
        } catch (_: ActivityNotFoundException) {
            false
        }
    }
}
`;
}

function buildActivityMainXml(): string {
  return `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:background="#F6F6F3"
    android:gravity="center"
    android:orientation="vertical"
    android:padding="28dp">

    <TextView
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="@string/app_name"
        android:textColor="#141517"
        android:textSize="28sp"
        android:textStyle="bold" />

    <TextView
        android:id="@+id/tvStatus"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_marginTop="12dp"
        android:gravity="center"
        android:textColor="#4A4E55"
        android:textSize="14sp" />

    <Button
        android:id="@+id/btnApplyGo"
        android:layout_width="match_parent"
        android:layout_height="52dp"
        android:layout_marginTop="28dp"
        android:backgroundTint="#1D4ED8"
        android:text="@string/apply_go_launcher"
        android:textColor="#FFFFFF" />

    <TextView
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_marginTop="20dp"
        android:gravity="center"
        android:lineSpacingExtra="4dp"
        android:text="@string/apply_hint"
        android:textColor="#575B61"
        android:textSize="13sp" />
</LinearLayout>
`;
}

function buildWorkflowYaml(): string {
  return `name: Build Android APK

on:
  push:
    branches: [ main, master ]
  workflow_dispatch:

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Set up JDK 17
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: '17'

      - name: Set up Android SDK
        uses: android-actions/setup-android@v3

      - name: Set up Gradle 8.7
        uses: gradle/actions/setup-gradle@v4
        with:
          gradle-version: '8.7'

      - name: Build Debug APK
        run: gradle assembleDebug --no-daemon

      - name: Upload APK artifact
        uses: actions/upload-artifact@v4
        with:
          name: traco-icon-pack-apk
          path: app/build/outputs/apk/debug/app-debug.apk
          retention-days: 30
`;
}

function buildReadme(iconCount: number, totalComps: number): string {
  return `# Traço — Vidro Fosco (${iconCount} ícones · GO Launcher 3.42)

Projeto Android pronto para compilar automaticamente via **GitHub Actions** e gerar um **APK instalável** com **${iconCount} ícones PNG 1024×1024 transparente** em \`app/src/main/res/drawable-nodpi/\`${
    totalComps > 0 ? ` e **${totalComps} mapeamentos exatos** em \`appfilter.xml\`.` : '.'
  }

## Gerar o APK no GitHub (3 passos)

1. Crie um repositório novo no GitHub e envie todo o conteúdo extraído deste ZIP.
2. Abra a aba **Actions** — o workflow **Build Android APK** compila automaticamente.
3. Ao concluir, baixe o artifact **traco-icon-pack-apk**, extraia \`app-debug.apk\` e instale no Galaxy A34 5G.

## Aplicar no GO Launcher 3.42

Abra o app **Traço — Vidro Fosco** e toque em **Aplicar no GO Launcher 3.42**. Caso a build 3.42 no Android 16 ignore o broadcast legado, vá em **Temas > Instalados** ou **Configurações > Ícones > Pacote de ícones**.
`;
}

export async function exportAndroidProjectZip(
  svgByAppId: Record<string, SVGSVGElement | null>,
  mapping: ParsedBaseMapping | null,
  onProgress?: (current: number, total: number, currentLabel: string) => void
): Promise<{ filename: string; iconCount: number; componentCount: number }> {
  const zip = new JSZip();

  const handcraftedByRes = new Map(APP_SPECS.map((s) => [s.resourceName, s]));
  const handcraftedByPkg = new Map(APP_SPECS.map((s) => [s.packageName, s]));

  // Modo curado: exporta SOMENTE os ícones artesanais (18 originais + CRAFTED_FOSCO_ICONS)
  const exportedResourceNames: string[] = [];
  const writtenPngSet = new Set<string>();
  let includedComponentCount = 0;

  const curatedFromJson =
    mapping && mapping.automaticApps.length > 0
      ? mapping.automaticApps.filter(
          (app) =>
            handcraftedByRes.has(app.resourceName) ||
            (app.packageName ? handcraftedByPkg.has(app.packageName) : false) ||
            Boolean(CRAFTED_FOSCO_ICONS[app.resourceName])
        )
      : [];

  const totalWork =
    curatedFromJson.length > 0
      ? curatedFromJson.length
      : APP_SPECS.length + Object.keys(CRAFTED_FOSCO_ICONS).length;

  let completed = 0;

  if (curatedFromJson.length > 0) {
    for (const app of curatedFromJson) {
      if (writtenPngSet.has(app.resourceName)) {
        completed += 1;
        continue;
      }

      const handcrafted =
        handcraftedByRes.get(app.resourceName) ??
        (app.packageName ? handcraftedByPkg.get(app.packageName) : undefined);
      const craftedRenderer = CRAFTED_FOSCO_ICONS[app.resourceName];

      if (handcrafted && svgByAppId[handcrafted.id]) {
        const pngBlob = await svgElementToPngBlob(
          svgByAppId[handcrafted.id],
          `${app.name} — Vidro Fosco`,
          1024
        );
        zip.file(`app/src/main/res/drawable-nodpi/${app.pngFilename}`, pngBlob);
        writtenPngSet.add(app.resourceName);
        exportedResourceNames.push(app.resourceName);
        includedComponentCount += app.components.length;
      } else if (craftedRenderer) {
        const svgMarkup = craftedRenderer(1024);
        const pngBlob = await svgStringToPngBlob(svgMarkup, 1024);
        zip.file(`app/src/main/res/drawable-nodpi/${app.pngFilename}`, pngBlob);
        writtenPngSet.add(app.resourceName);
        exportedResourceNames.push(app.resourceName);
        includedComponentCount += app.components.length;
      }

      completed += 1;
      onProgress?.(completed, totalWork, app.name);
    }
  } else {
    for (const app of APP_SPECS) {
      const svgEl = svgByAppId[app.id] ?? null;
      if (svgEl) {
        const pngBlob = await svgElementToPngBlob(
          svgEl,
          `${app.name} — Vidro Fosco`,
          1024
        );
        zip.file(`app/src/main/res/drawable-nodpi/${app.pngFilename}`, pngBlob);
        writtenPngSet.add(app.resourceName);
        exportedResourceNames.push(app.resourceName);
      }
      completed += 1;
      onProgress?.(completed, totalWork, app.name);
    }
    for (const [resName, renderer] of Object.entries(CRAFTED_FOSCO_ICONS)) {
      if (writtenPngSet.has(resName)) {
        completed += 1;
        continue;
      }
      const pngBlob = await svgStringToPngBlob(renderer(1024), 1024);
      zip.file(`app/src/main/res/drawable-nodpi/${resName}.png`, pngBlob);
      writtenPngSet.add(resName);
      exportedResourceNames.push(resName);
      completed += 1;
      onProgress?.(completed, totalWork, resName);
    }
  }

  // Ícone do próprio app (launcher icon 192px)
  const camSvg = svgByAppId.camera ?? null;
  if (camSvg) {
    const launcherBlob = await svgElementToPngBlob(camSvg, 'Traço', 192);
    zip.file('app/src/main/res/mipmap-xxxhdpi/ic_launcher.png', launcherBlob);
  }

  // Arquivos Gradle
  zip.file(
    'settings.gradle.kts',
    `pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}
rootProject.name = "TracoIconPack"
include(":app")
`
  );

  zip.file(
    'build.gradle.kts',
    `plugins {
    id("com.android.application") version "8.5.2" apply false
    id("org.jetbrains.kotlin.android") version "1.9.24" apply false
}
`
  );

  zip.file(
    'gradle.properties',
    `org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8
android.useAndroidX=true
kotlin.code.style=official
`
  );

  zip.file(
    'app/build.gradle.kts',
    `plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.traco.iconpack"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.traco.iconpack.vidrofosco"
        minSdk = 24
        targetSdk = 34
        versionCode = 1
        versionName = "1.0.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
}
`
  );

  zip.file('app/src/main/AndroidManifest.xml', buildManifestXml());
  zip.file(
    'app/src/main/java/com/traco/iconpack/MainActivity.kt',
    buildMainActivityKt(exportedResourceNames.length)
  );
  zip.file(
    'app/src/main/java/com/traco/iconpack/GoLauncherApplier.kt',
    buildGoLauncherApplierKt()
  );
  zip.file('app/src/main/res/layout/activity_main.xml', buildActivityMainXml());
  zip.file(
    'app/src/main/res/values/strings.xml',
    `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_name">Traço — Vidro Fosco</string>
    <string name="apply_go_launcher">Aplicar no GO Launcher 3.42</string>
    <string name="apply_hint">Se a v3.42 não trocar automaticamente, abra Temas &gt; Instalados ou Configurações &gt; Ícones &gt; Pacote de ícones.</string>
</resources>
`
  );
  zip.file(
    'app/src/main/res/values/themes.xml',
    `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <style name="Theme.TracoIconPack" parent="android:Theme.Material.Light.NoActionBar" />
</resources>
`
  );

  const appfilterXml = buildAppFilterXml(mapping, writtenPngSet);
  const drawableXml = buildDrawableXml(exportedResourceNames);
  zip.file('app/src/main/assets/appfilter.xml', appfilterXml);
  zip.file('app/src/main/res/xml/appfilter.xml', appfilterXml);
  zip.file('app/src/main/assets/drawable.xml', drawableXml);
  zip.file('app/src/main/res/xml/drawable.xml', drawableXml);

  zip.file('.github/workflows/build-apk.yml', buildWorkflowYaml());
  zip.file(
    'README.md',
    buildReadme(exportedResourceNames.length, includedComponentCount)
  );

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  const filename = `traco-vidro-fosco-${exportedResourceNames.length}-curados-android.zip`;
  const url = URL.createObjectURL(zipBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);

  return {
    filename,
    iconCount: exportedResourceNames.length,
    componentCount: includedComponentCount,
  };
}
