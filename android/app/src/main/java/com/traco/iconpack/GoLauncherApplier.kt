package com.traco.iconpack

import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent

object GoLauncherApplier {
    private const val GO_PACKAGE = "com.gau.go.launcherex"

    fun isGoLauncherInstalled(context: Context): Boolean {
        return context.packageManager.getLaunchIntentForPackage(GO_PACKAGE) != null
    }

    /**
     * Estratégia à prova de falha para GO Launcher 3.42 no Android 16:
     * 1) Verifica visibilidade via <queries>
     * 2) Tenta o broadcast legado de tema dentro de try/catch
     * 3) Sempre abre o GO Launcher como fallback garantido
     */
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
            // Builds 3.42 e Android 16 podem ignorar broadcasts legados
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
