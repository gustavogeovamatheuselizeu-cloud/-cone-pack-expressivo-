package com.traco.iconpack

import android.content.ActivityNotFoundException
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.provider.Settings

data class ApplyResult(
    val launched: Boolean,
    val openedThemeScreen: Boolean,
    val message: String
)

object GoLauncherApplier {
    const val GO_PACKAGE = "com.gau.go.launcherex"

    private val BROADCAST_ACTIONS = listOf(
        "com.gau.go.launcherex.ACTION_APPLY_THEME",
        "com.gau.go.launcherex.ACTION_APPLY_ICON_THEME",
        "com.gau.go.launcherex.theme.ACTION_APPLY",
        "com.gau.go.launcherex.action.THEME_APPLY",
        "com.jiubang.intent.action.APPLY_THEME"
    )

    private val THEME_ACTIVITIES = listOf(
        "com.gau.go.launcherex.MyThemes.MyThemeActivity",
        "com.jiubang.ggheart.apps.desks.diy.themescan.ThemeManageActivity",
        "com.jiubang.ggheart.apps.desks.diy.themescan.ThemeManageNewActivity",
        "com.jiubang.ggheart.apps.desks.Preferences.DeskSettingMainActivity"
    )

    fun isGoLauncherInstalled(context: Context): Boolean {
        return getGoLauncherVersion(context) != null ||
            context.packageManager.getLaunchIntentForPackage(GO_PACKAGE) != null
    }

    fun getGoLauncherVersion(context: Context): String? {
        return try {
            val info = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                context.packageManager.getPackageInfo(
                    GO_PACKAGE,
                    PackageManager.PackageInfoFlags.of(0)
                )
            } else {
                @Suppress("DEPRECATION")
                context.packageManager.getPackageInfo(GO_PACKAGE, 0)
            }
            info.versionName ?: "instalado"
        } catch (_: Exception) {
            null
        }
    }

    fun trySendLegacyBroadcasts(context: Context) {
        for (action in BROADCAST_ACTIONS) {
            try {
                val intent = Intent(action).apply {
                    setPackage(GO_PACKAGE)
                    putExtra("packageName", context.packageName)
                    putExtra("pkg", context.packageName)
                    putExtra("theme_package", context.packageName)
                    putExtra("themePackage", context.packageName)
                }
                context.sendBroadcast(intent)
            } catch (_: Exception) {
                // Builds 3.42 / Android 16 podem ignorar receivers não exportados
            }
        }
    }

    fun openGoThemeManager(context: Context): Boolean {
        for (className in THEME_ACTIVITIES) {
            try {
                val intent = Intent().apply {
                    component = ComponentName(GO_PACKAGE, className)
                    addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    putExtra("packageName", context.packageName)
                    putExtra("theme_package", context.packageName)
                }
                context.startActivity(intent)
                return true
            } catch (_: Exception) {
                // Tenta a próxima tela conhecida
            }
        }
        return false
    }

    fun openGoAppInfo(context: Context): Boolean {
        return try {
            val intent = Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS).apply {
                data = Uri.parse("package:$GO_PACKAGE")
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            context.startActivity(intent)
            true
        } catch (_: Exception) {
            false
        }
    }

    fun applyToGoLauncher(context: Context): ApplyResult {
        if (!isGoLauncherInstalled(context)) {
            return ApplyResult(
                launched = false,
                openedThemeScreen = false,
                message = "GO Launcher (com.gau.go.launcherex) não encontrado no aparelho."
            )
        }

        // 1. Dispara broadcasts legados aceitos por versões antigas do GO Launcher
        trySendLegacyBroadcasts(context)

        // 2. Tenta abrir diretamente a tela de Temas / Meus Temas
        if (openGoThemeManager(context)) {
            return ApplyResult(
                launched = true,
                openedThemeScreen = true,
                message = "Tela de temas do GO Launcher aberta. Procure \"Traço — Vidro Fosco\" em Instalados."
            )
        }

        // 3. Fallback garantido: abre o GO Launcher principal
        return try {
            val launch = context.packageManager.getLaunchIntentForPackage(GO_PACKAGE)
            if (launch != null) {
                launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                context.startActivity(launch)
                ApplyResult(
                    launched = true,
                    openedThemeScreen = false,
                    message = "GO Launcher aberto. Segure na tela inicial > Temas > Instalados e toque em Traço — Vidro Fosco."
                )
            } else {
                ApplyResult(
                    launched = false,
                    openedThemeScreen = false,
                    message = "Não foi possível abrir o GO Launcher diretamente."
                )
            }
        } catch (_: ActivityNotFoundException) {
            ApplyResult(
                launched = false,
                openedThemeScreen = false,
                message = "Atividade principal do GO Launcher indisponível."
            )
        }
    }
}
