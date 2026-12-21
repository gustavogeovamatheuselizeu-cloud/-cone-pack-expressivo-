import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface SnippetTab {
  id: 'manifest' | 'appfilter' | 'apply';
  label: string;
  filename: string;
  description: string;
  code: string;
}

const SNIPPETS: SnippetTab[] = [
  {
    id: 'manifest',
    label: 'AndroidManifest.xml',
    filename: 'app/src/main/AndroidManifest.xml',
    description:
      'Declara visibilidade de pacotes (<queries>) para Android 11–16 e os intent-filters obrigatórios para que o GO Launcher 3.42 reconheça seu app como pacote de ícones.',
    code: `<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <!-- Obrigatório no Android 11+ (incluindo Android 16 no Galaxy A34) -->
    <queries>
        <package android:name="com.gau.go.launcherex" />
        <intent>
            <action android:name="com.gau.go.launcherex.theme" />
        </intent>
        <intent>
            <action android:name="org.adw.launcher.THEMES" />
        </intent>
    </queries>

    <application ...>
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:label="@string/app_name">

            <!-- Abertura normal do seu app -->
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>

            <!-- Descoberta pelo GO Launcher (com.gau.go.launcherex) -->
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <action android:name="com.gau.go.launcherex.theme" />
                <category android:name="android.intent.category.DEFAULT" />
            </intent-filter>

            <!-- Compatibilidade com seletor padrão de pacotes de ícones -->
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
</manifest>`,
  },
  {
    id: 'appfilter',
    label: 'appfilter.xml',
    filename: 'assets/appfilter.xml  +  res/xml/appfilter.xml',
    description:
      'Mantenha o mesmo arquivo em assets/ e res/xml/ (e liste os mesmos nomes em drawable.xml). Sem <iconback>, <iconmask>, <iconupon> ou <scale> global para manter apps não mapeados originais.',
    code: `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <!-- Sem máscara, fundo ou escala global: apps fora da lista ficam originais -->

    <!-- Copie cada ComponentInfo exato da sua Base-236-apps-GO-Launcher.json -->
    <!-- PNGs em res/drawable-nodpi/ sem a extensão .png no atributo drawable -->
    <item
        component="ComponentInfo{com.sec.android.app.camera/ATIVIDADE_EXATA_DA_BASE}"
        drawable="ic_camera" />
    <item
        component="ComponentInfo{com.sec.android.app.clockpackage/ATIVIDADE_EXATA_DA_BASE}"
        drawable="ic_relogio" />
    <item
        component="ComponentInfo{com.sec.android.app.popupcalculator/ATIVIDADE_EXATA_DA_BASE}"
        drawable="ic_calculadora" />
    <item
        component="ComponentInfo{com.sec.android.gallery3d/ATIVIDADE_EXATA_DA_BASE}"
        drawable="ic_galeria" />
    <item
        component="ComponentInfo{com.sec.android.app.myfiles/ATIVIDADE_EXATA_DA_BASE}"
        drawable="ic_meus_arquivos" />
    <item
        component="ComponentInfo{com.samsung.android.dialer/ATIVIDADE_EXATA_DA_BASE}"
        drawable="ic_telefone" />
    <item
        component="ComponentInfo{com.google.android.gm/ATIVIDADE_EXATA_DA_BASE}"
        drawable="ic_gmail" />
</resources>`,
  },
  {
    id: 'apply',
    label: 'Botão Aplicar (Kotlin)',
    filename: 'GoLauncherApplier.kt',
    description:
      'O GO Launcher 3.42 não oferece uma API pública de aplicação silenciosa garantida no Android 16. O fluxo à prova de falha verifica instalação, dispara o broadcast legado com segurança e sempre abre o launcher com instrução direta de backup.',
    code: `fun applyToGoLauncher(context: Context): Boolean {
    val goPkg = "com.gau.go.launcherex"
    val pm = context.packageManager

    // 1. Confere se o GO Launcher está visível (exige <queries> no Manifest)
    val launchIntent = pm.getLaunchIntentForPackage(goPkg) ?: return false

    // 2. Tentativa opcional de broadcast legado (pode ser ignorada na v3.42 / Android 16)
    try {
        val applyBroadcast = Intent("com.gau.go.launcherex.ACTION_APPLY_THEME").apply {
            setPackage(goPkg)
            putExtra("packageName", context.packageName)
            putExtra("theme_package", context.packageName)
        }
        context.sendBroadcast(applyBroadcast)
    } catch (_: Exception) {
        // Ignora falhas silenciosamente e segue para o fluxo confiável
    }

    // 3. Fallback garantido: abre o GO Launcher para aplicar em 2 toques
    return try {
        launchIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        context.startActivity(launchIntent)
        true
    } catch (_: ActivityNotFoundException) {
        false
    }
}`,
  },
];

const CHECKLIST_ITEMS = [
  {
    number: '01',
    title: 'PNGs em res/drawable-nodpi/',
    detail:
      'Coloque todos os 1024 × 1024 px com transparência em res/drawable-nodpi/ para evitar reescala automática pelo Android e manter nitidez idêntica no Galaxy A34 5G.',
  },
  {
    number: '02',
    title: 'Arquivos duplicados para máxima leitura',
    detail:
      'Replique appfilter.xml e drawable.xml tanto em assets/ quanto em res/xml/. O GO Launcher legado prioriza assets/, enquanto outros seletores leem res/xml/.',
  },
  {
    number: '03',
    title: 'Zero fallback de máscara ou escala',
    detail:
      'Remova <iconback>, <iconmask>, <iconupon> e <scale>. Assim, os ícones fora da lista preservam o visual original sem moldura indesejada.',
  },
  {
    number: '04',
    title: 'Cache agressivo e Android 16',
    detail:
      'Após atualizar o APK do pacote, se um ícone antigo persistir na 3.42, limpe apenas o cache do GO Launcher (Configurações > Apps > GO Launcher > Armazenamento > Limpar cache) e reabra o launcher.',
  },
];

export const GoLauncherGuide: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SnippetTab['id']>('manifest');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const current = SNIPPETS.find((s) => s.id === activeTab) ?? SNIPPETS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopiedId(current.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Silencioso caso clipboard não esteja disponível
    }
  };

  return (
    <section
      id="go-launcher"
      className="mx-auto max-w-6xl border-t border-[#141517]/8 px-6 py-20 lg:px-10"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#575B61]">
          Integração Android · com.gau.go.launcherex · versão 3.42
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#141517] sm:text-3xl">
          Aplicação automática no GO Launcher 3.42
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#4A4E55]">
          O GO Launcher 3.42 não expõe uma API pública oficial de troca silenciosa de ícones compatível com as restrições do Android 16. Para que o app nunca falhe, use a combinação de descoberta por Manifest (<span className="font-mono text-xs">com.gau.go.launcherex.theme</span> + <span className="font-mono text-xs">&lt;queries&gt;</span>), tentativa segura de broadcast legado e redirecionamento direto para{' '}
          <strong className="font-semibold text-[#141517]">
            Temas &gt; Instalados
          </strong>{' '}
          ou{' '}
          <strong className="font-semibold text-[#141517]">
            Configurações &gt; Ícones &gt; Pacote de ícones
          </strong>
          .
        </p>
      </div>

      {/* Checklist without card clutter */}
      <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {CHECKLIST_ITEMS.map((item) => (
          <div key={item.number} className="space-y-2">
            <p className="font-mono text-xs text-[#575B61] tabular-nums">
              {item.number}
            </p>
            <h3 className="text-sm font-semibold text-[#141517]">
              {item.title}
            </h3>
            <p className="text-xs leading-relaxed text-[#575B61]">
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Interactive code snippets */}
      <div className="mt-12 overflow-hidden rounded-2xl border border-[#141517]/10 bg-[#15181F] text-[#F1F3F5]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-1">
            {SNIPPETS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-white/12 text-white'
                      : 'text-[#9DA5B4] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/18"
          >
            {copiedId === current.id ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#4ADE80]" />
                Copiado
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copiar código
              </>
            )}
          </button>
        </div>

        <div className="px-4 py-4 sm:px-6">
          <p className="text-xs text-[#9DA5B4]">
            <span className="font-mono text-[#E2E8F0]">{current.filename}</span>
            <span className="mx-2 text-white/25">·</span>
            <span>{current.description}</span>
          </p>
          <pre className="mt-4 overflow-x-auto rounded-xl bg-[#0F1218] p-4 font-mono text-[12px] leading-relaxed text-[#E2E8F0]">
            <code>{current.code}</code>
          </pre>
        </div>
      </div>

      {/* Note on 3.42 manual fallback */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#141517]/8 pt-5 text-xs text-[#575B61]">
        <p className="max-w-3xl leading-relaxed">
          <strong className="font-semibold text-[#141517]">
            Por que o botão de aplicar direto às vezes falha:
          </strong>{' '}
          (1) falta do bloco <span className="font-mono">&lt;queries&gt;</span> no Android 11–16; (2) receiver de broadcast não exportado ou desativado nas builds 3.42 do GO Launcher; (3) ausência de{' '}
          <span className="font-mono">com.gau.go.launcherex.theme</span> ou{' '}
          <span className="font-mono">assets/appfilter.xml</span>; ou (4) restrição do Android 16 ao executar launch/broadcast para pacotes legados.
        </p>
      </div>
    </section>
  );
};
