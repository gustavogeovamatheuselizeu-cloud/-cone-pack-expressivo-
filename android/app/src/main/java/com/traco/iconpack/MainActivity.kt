package com.traco.iconpack

import android.app.Activity
import android.app.AlertDialog
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.graphics.Color
import android.os.Bundle
import android.text.Editable
import android.text.TextWatcher
import android.view.Gravity
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.BaseAdapter
import android.widget.Button
import android.widget.EditText
import android.widget.GridView
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import android.widget.Toast
import org.xmlpull.v1.XmlPullParser
import org.xmlpull.v1.XmlPullParserFactory

data class IconEntry(
    val resourceName: String,
    val displayName: String,
    val resId: Int
)

class MainActivity : Activity() {

    private var allIcons: List<IconEntry> = emptyList()
    private var filteredIcons: List<IconEntry> = emptyList()
    private var appfilterCount: Int = 0
    private lateinit var gridAdapter: IconGridAdapter

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        allIcons = loadIconsFromAssets()
        filteredIcons = allIcons
        appfilterCount = countAppfilterItems()

        val tvSubtitle = findViewById<TextView>(R.id.tvSubtitle)
        tvSubtitle.text = "${allIcons.size} ícones · $appfilterCount mapeamentos"

        // Tabs
        val tabApply = findViewById<Button>(R.id.tabApply)
        val tabIcons = findViewById<Button>(R.id.tabIcons)
        val tabDiag = findViewById<Button>(R.id.tabDiag)
        val panelApply = findViewById<ScrollView>(R.id.panelApply)
        val panelIcons = findViewById<LinearLayout>(R.id.panelIcons)
        val panelDiag = findViewById<ScrollView>(R.id.panelDiag)

        fun selectTab(index: Int) {
            val tabs = listOf(tabApply, tabIcons, tabDiag)
            tabs.forEachIndexed { i, btn ->
                if (i == index) {
                    btn.setBackgroundResource(R.drawable.bg_tab_active)
                    btn.setTextColor(Color.WHITE)
                    btn.paint.isFakeBoldText = true
                } else {
                    btn.setBackgroundColor(Color.TRANSPARENT)
                    btn.setTextColor(Color.parseColor("#94A3B8"))
                    btn.paint.isFakeBoldText = false
                }
            }
            panelApply.visibility = if (index == 0) View.VISIBLE else View.GONE
            panelIcons.visibility = if (index == 1) View.VISIBLE else View.GONE
            panelDiag.visibility = if (index == 2) View.VISIBLE else View.GONE
        }

        tabApply.setOnClickListener { selectTab(0) }
        tabIcons.setOnClickListener { selectTab(1) }
        tabDiag.setOnClickListener { selectTab(2) }
        findViewById<TextView>(R.id.tvSeeAllIcons).setOnClickListener { selectTab(1) }

        // Status GO Launcher
        val goVersion = GoLauncherApplier.getGoLauncherVersion(this)
        val tvGoBadge = findViewById<TextView>(R.id.tvGoBadge)
        val tvStatusDetail = findViewById<TextView>(R.id.tvStatusDetail)
        val cardWarning = findViewById<LinearLayout>(R.id.cardAppfilterWarning)

        if (goVersion != null) {
            tvGoBadge.text = "GO LAUNCHER DETECTADO · v$goVersion"
            tvStatusDetail.text =
                "Pacote registrado como tema oficial (${packageName}). Toque abaixo para enviar o comando e abrir a seleção no GO Launcher."
        } else {
            tvGoBadge.text = "GO LAUNCHER NÃO DETECTADO"
            tvStatusDetail.text =
                "Não foi possível confirmar o pacote com.gau.go.launcherex. Verifique se o GO Launcher 3.42 está instalado neste aparelho."
        }

        cardWarning.visibility = if (appfilterCount < 100) View.VISIBLE else View.GONE

        // Actions
        findViewById<Button>(R.id.btnApplyGo).setOnClickListener {
            val result = GoLauncherApplier.applyToGoLauncher(this)
            Toast.makeText(this, result.message, Toast.LENGTH_LONG).show()
        }

        findViewById<Button>(R.id.btnOpenThemes).setOnClickListener {
            val opened = GoLauncherApplier.openGoThemeManager(this)
            if (!opened) {
                Toast.makeText(
                    this,
                    "Não foi possível abrir direto a tela de temas. Use Aplicar no GO Launcher 3.42.",
                    Toast.LENGTH_LONG
                ).show()
            }
        }

        findViewById<Button>(R.id.btnGoInfo).setOnClickListener {
            val opened = GoLauncherApplier.openGoAppInfo(this)
            if (opened) {
                Toast.makeText(
                    this,
                    "Toque em Armazenamento > Limpar cache e reabra o GO Launcher.",
                    Toast.LENGTH_LONG
                ).show()
            }
        }

        // Preview strip on Tab 1 (up to 10 icons across 2 rows)
        populatePreviewRow(findViewById(R.id.previewRow1), allIcons.take(5))
        populatePreviewRow(findViewById(R.id.previewRow2), allIcons.drop(5).take(5))

        // Tab 2: Full searchable icon grid
        val tvIconsCount = findViewById<TextView>(R.id.tvIconsCount)
        val gridIcons = findViewById<GridView>(R.id.gridIcons)
        val etSearch = findViewById<EditText>(R.id.etSearch)

        gridAdapter = IconGridAdapter()
        gridIcons.adapter = gridAdapter
        tvIconsCount.text = "${filteredIcons.size} ícones disponíveis (toque para ampliar)"

        gridIcons.setOnItemClickListener { _, _, position, _ ->
            showIconPreviewDialog(filteredIcons[position])
        }

        etSearch.addTextChangedListener(object : TextWatcher {
            override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) {}
            override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) {
                val q = s?.toString()?.trim()?.lowercase().orEmpty()
                filteredIcons = if (q.isEmpty()) {
                    allIcons
                } else {
                    allIcons.filter {
                        it.displayName.lowercase().contains(q) ||
                            it.resourceName.lowercase().contains(q)
                    }
                }
                tvIconsCount.text = "${filteredIcons.size} ícones encontrados"
                gridAdapter.notifyDataSetChanged()
            }
            override fun afterTextChanged(s: Editable?) {}
        })

        // Tab 3: Diagnostic report
        val diagLines = listOf(
            "package:        $packageName",
            "go_package:     ${GoLauncherApplier.GO_PACKAGE}",
            "go_version:     ${goVersion ?: "não detectado"}",
            "icons_bundled:  ${allIcons.size}",
            "appfilter_map:  $appfilterCount",
            "themecfg.xml:   ${assetExists("themecfg.xml")}",
            "theme_res.xml:  ${assetExists("theme_resources.xml")}",
            "app_func.xml:   ${assetExists("app_func_theme.xml")}",
            "desk.xml:       ${assetExists("desk.xml")}",
            "appfilter.xml:  ${assetExists("appfilter.xml")}",
            "drawable.xml:   ${assetExists("drawable.xml")}",
            "themepreview:   ${resources.getIdentifier("themepreview", "drawable", packageName) != 0}"
        )
        findViewById<TextView>(R.id.tvDiagText).text = diagLines.joinToString("\n")

        findViewById<Button>(R.id.btnCopyPkg).setOnClickListener {
            val cb = getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
            cb.setPrimaryClip(ClipData.newPlainText("package", packageName))
            Toast.makeText(this, "ID copiado: $packageName", Toast.LENGTH_SHORT).show()
        }
    }

    private fun populatePreviewRow(container: LinearLayout, items: List<IconEntry>) {
        container.removeAllViews()
        val sizePx = (48 * resources.displayMetrics.density).toInt()
        for (entry in items) {
            val iv = ImageView(this).apply {
                setImageResource(entry.resId)
                scaleType = ImageView.ScaleType.FIT_CENTER
                contentDescription = entry.displayName
                layoutParams = LinearLayout.LayoutParams(0, sizePx, 1f).apply {
                    marginStart = 4
                    marginEnd = 4
                }
                setOnClickListener { showIconPreviewDialog(entry) }
            }
            container.addView(iv)
        }
    }

    private fun showIconPreviewDialog(entry: IconEntry) {
        val wrap = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setPadding(48, 48, 48, 32)
            setBackgroundColor(Color.parseColor("#181C24"))
        }
        val sizePx = (140 * resources.displayMetrics.density).toInt()
        val iv = ImageView(this).apply {
            setImageResource(entry.resId)
            scaleType = ImageView.ScaleType.FIT_CENTER
            layoutParams = LinearLayout.LayoutParams(sizePx, sizePx)
        }
        val tvName = TextView(this).apply {
            text = entry.displayName
            setTextColor(Color.WHITE)
            textSize = 18f
            paint.isFakeBoldText = true
            setPadding(0, 28, 0, 8)
        }
        val tvFile = TextView(this).apply {
            text = "res/drawable-nodpi/${entry.resourceName}.png"
            setTextColor(Color.parseColor("#94A3B8"))
            textSize = 12f
        }
        wrap.addView(iv)
        wrap.addView(tvName)
        wrap.addView(tvFile)

        AlertDialog.Builder(this)
            .setView(wrap)
            .setPositiveButton("Fechar", null)
            .show()
    }

    private fun assetExists(name: String): String {
        return try {
            assets.open(name).use { "OK" }
        } catch (_: Exception) {
            "AUSENTE"
        }
    }

    private fun countAppfilterItems(): Int {
        var count = 0
        try {
            assets.open("appfilter.xml").use { input ->
                val parser = XmlPullParserFactory.newInstance().newPullParser()
                parser.setInput(input, "UTF-8")
                var event = parser.eventType
                while (event != XmlPullParser.END_DOCUMENT) {
                    if (event == XmlPullParser.START_TAG && parser.name == "item") {
                        count += 1
                    }
                    event = parser.next()
                }
            }
        } catch (_: Exception) {
            // Sem itens
        }
        return count
    }

    private fun loadIconsFromAssets(): List<IconEntry> {
        val list = mutableListOf<IconEntry>()
        val seen = mutableSetOf<String>()
        try {
            assets.open("drawable.xml").use { input ->
                val parser = XmlPullParserFactory.newInstance().newPullParser()
                parser.setInput(input, "UTF-8")
                var event = parser.eventType
                while (event != XmlPullParser.END_DOCUMENT) {
                    if (event == XmlPullParser.START_TAG && parser.name == "item") {
                        val name = parser.getAttributeValue(null, "drawable")?.trim().orEmpty()
                        if (name.isNotEmpty() && seen.add(name)) {
                            val resId = resources.getIdentifier(name, "drawable", packageName)
                            if (resId != 0) {
                                list.add(
                                    IconEntry(
                                        resourceName = name,
                                        displayName = prettifyName(name),
                                        resId = resId
                                    )
                                )
                            }
                        }
                    }
                    event = parser.next()
                }
            }
        } catch (_: Exception) {
            // Fallback vazio
        }
        return list
    }

    private fun prettifyName(resName: String): String {
        return resName
            .removePrefix("ic_")
            .split("_")
            .filter { it.isNotBlank() }
            .joinToString(" ") { part ->
                part.replaceFirstChar { if (it.isLowerCase()) it.titlecase() else it.toString() }
            }
    }

    private inner class IconGridAdapter : BaseAdapter() {
        override fun getCount(): Int = filteredIcons.size
        override fun getItem(position: Int): Any = filteredIcons[position]
        override fun getItemId(position: Int): Long = position.toLong()

        override fun getView(position: Int, convertView: View?, parent: ViewGroup?): View {
            val view = convertView ?: LayoutInflater.from(this@MainActivity)
                .inflate(R.layout.item_icon, parent, false)
            val entry = filteredIcons[position]
            view.findViewById<ImageView>(R.id.ivIcon).setImageResource(entry.resId)
            view.findViewById<TextView>(R.id.tvLabel).text = entry.displayName
            return view
        }
    }
}
