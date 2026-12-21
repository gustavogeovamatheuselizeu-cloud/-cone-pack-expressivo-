package com.traco.iconpack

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
            getString(R.string.status_go_ready)
        } else {
            getString(R.string.status_go_missing)
        }

        btnApply.setOnClickListener {
            val opened = GoLauncherApplier.applyToGoLauncher(this)
            if (opened) {
                Toast.makeText(
                    this,
                    getString(R.string.toast_go_opened),
                    Toast.LENGTH_LONG
                ).show()
            } else {
                Toast.makeText(
                    this,
                    getString(R.string.toast_go_missing),
                    Toast.LENGTH_LONG
                ).show()
            }
        }
    }
}
