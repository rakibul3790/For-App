package com.rakib.inknest

import android.content.Context
import android.content.Intent
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.Path
import android.net.Uri
import android.os.Bundle
import android.provider.DocumentsContract
import android.view.Gravity
import android.view.View
import android.view.WindowInsets
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.ScrollView
import kotlin.math.exp
import kotlin.math.pow

class SettingsActivity : BaseActivity() {
    companion object { const val REQ_TREE = 21 }

    private lateinit var body: LinearLayout

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.setDecorFitsSystemWindows(false)
        val root = LinearLayout(this)
        root.orientation = LinearLayout.VERTICAL
        root.setBackgroundColor(C.BG)
        root.setOnApplyWindowInsetsListener { v, ins ->
            val i = ins.getInsets(WindowInsets.Type.systemBars() or WindowInsets.Type.displayCutout())
            v.setPadding(i.left, i.top, i.right, i.bottom)
            ins
        }
        setContentView(root)
        val head = hbox()
        head.setPadding(dp(8), dp(10), dp(16), dp(6))
        head.addView(IconButton(this, Icon.BACK).onClick { finish() }, llp(dp(46), dp(46)))
        head.addView(label(getString(R.string.settings), 24f, C.TEXT, true).apply { typeface = android.graphics.Typeface.create(android.graphics.Typeface.SERIF, android.graphics.Typeface.BOLD) }, llp(0, WRAP, 1f).apply { leftMargin = dp(6) })
        root.addView(head, llp(MATCH, WRAP))
        val sv = ScrollView(this)
        body = vbox()
        body.setPadding(dp(18), 0, dp(18), dp(30))
        sv.addView(body, FrameLayout.LayoutParams(MATCH, WRAP))
        root.addView(sv, llp(MATCH, 0, 1f))
        build()
    }

    private fun group(title: String): LinearLayout {
        body.addView(sectionTitle(title).apply { setPadding(dp(4), dp(18), 0, dp(6)) })
        val g = vbox()
        g.background = rounded(C.PANEL, dp(18).toFloat(), C.STROKE, 1)
        g.setPadding(dp(14), dp(8), dp(14), dp(10))
        body.addView(g, llp(MATCH, WRAP))
        return g
    }

    private fun hint(g: LinearLayout, text: String) = g.addView(label(text, 11f, C.TEXT2).apply { setPadding(0, 0, 0, dp(6)) })

    private fun build() {
        body.removeAllViews()

        val lang = group(getString(R.string.language))
        val langs = listOf("en" to "English", "bn" to "বাংলা")
        val lrow = hbox()
        for ((code, nm) in langs) {
            lrow.addView(chip(nm, prefs.language == code) {
                if (prefs.language != code) {
                    prefs.language = code
                    val i = Intent(this, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TASK)
                    startActivity(i)
                    finish()
                }
            }, llp(WRAP, WRAP).apply { rightMargin = dp(8); topMargin = dp(4); bottomMargin = dp(4) })
        }
        lang.addView(lrow)
        hint(lang, getString(R.string.language_hint))

        val pen = group(getString(R.string.spen_section))
        if (prefs.spenSupported) {
            pen.addView(switchRow(getString(R.string.spen_only), prefs.spenOnly) { prefs.spenOnly = it })
            hint(pen, getString(R.string.spen_only_hint))
            pen.addView(label(getString(R.string.spen_button), 14f).apply { setPadding(0, dp(8), 0, dp(4)) })
            val brow = hbox()
            val opts = listOf("eraser" to R.string.btn_eraser, "eyedropper" to R.string.btn_eyedropper, "none" to R.string.btn_none)
            for ((k, res) in opts) brow.addView(chip(getString(res), prefs.spenButton == k) { prefs.spenButton = k; build() }, llp(WRAP, WRAP).apply { rightMargin = dp(6) })
            pen.addView(brow)
            hint(pen, getString(R.string.spen_button_hint))
        } else {
            hint(pen, getString(R.string.spen_none))
        }
        pen.addView(label(getString(R.string.pressure_curve), 14f).apply { setPadding(0, dp(10), 0, 0) })
        val curve = CurveView(this)
        curve.gamma = prefs.gamma
        pen.addView(sliderRow(getString(R.string.pressure_soft_firm), 100, (prefs.pressureCurve * 100).toInt(), { "$it" }) {
            prefs.pressureCurve = it / 100f
            curve.gamma = exp((prefs.pressureCurve - 0.5f) * 2.2f)
            curve.invalidate()
        })
        pen.addView(curve, llp(MATCH, dp(90)).apply { topMargin = dp(4) })
        hint(pen, getString(R.string.pressure_hint))

        val ges = group(getString(R.string.gestures))
        ges.addView(switchRow(getString(R.string.two_finger_undo), prefs.twoFingerUndo) { prefs.twoFingerUndo = it })
        ges.addView(switchRow(getString(R.string.three_finger_redo), prefs.threeFingerRedo) { prefs.threeFingerRedo = it })
        hint(ges, getString(R.string.gestures_hint))

        val iface = group(getString(R.string.interface_))
        iface.addView(switchRow(getString(R.string.left_handed), prefs.leftHanded) { prefs.leftHanded = it })
        hint(iface, getString(R.string.left_handed_hint))

        val files = group(getString(R.string.files))
        val tree = prefs.exportTree
        files.addView(label(getString(R.string.export_folder), 14f))
        files.addView(label(if (tree == null) getString(R.string.export_folder_none) else treeName(tree), 12f, C.TEXT2).apply { setPadding(0, dp(2), 0, dp(8)) })
        val frow = hbox()
        frow.addView(actionButton(getString(R.string.choose_folder), primary = true) {
            startActivityForResult(Intent(Intent.ACTION_OPEN_DOCUMENT_TREE), REQ_TREE)
        }, llp(0, WRAP, 1f))
        if (tree != null) frow.addView(actionButton(getString(R.string.clear)) { prefs.exportTree = null; build() }, llp(0, WRAP, 1f).apply { leftMargin = dp(8) })
        files.addView(frow, llp(MATCH, WRAP))
        hint(files, getString(R.string.export_folder_hint))

        val about = group(getString(R.string.about))
        val ver = try { packageManager.getPackageInfo(packageName, 0).versionName } catch (e: Exception) { "" }
        about.addView(label("InkNest $ver", 14f, C.TEXT, true))
        hint(about, getString(R.string.about_text))
    }

    private fun treeName(t: String): String = try {
        val id = DocumentsContract.getTreeDocumentId(Uri.parse(t))
        id.substringAfter(':').ifEmpty { id }
    } catch (e: Exception) { t }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        val uri = data?.data
        if (requestCode == REQ_TREE && resultCode == RESULT_OK && uri != null) {
            try {
                contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION)
                prefs.exportTree = uri.toString()
            } catch (e: Exception) { toast(getString(R.string.err_save)) }
            build()
        }
    }
}

/** Draws the pressure response curve (light → firm). */
class CurveView(ctx: Context) : View(ctx) {
    var gamma = 1f
    private val grid = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = C.STROKE; style = Paint.Style.STROKE; strokeWidth = 2f }
    private val line = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = C.ACCENT; style = Paint.Style.STROKE; strokeWidth = 5f; strokeCap = Paint.Cap.ROUND }
    private val path = Path()

    override fun onDraw(c: Canvas) {
        val pad = 10f
        val w = width - pad * 2; val h = height - pad * 2
        c.drawRect(pad, pad, pad + w, pad + h, grid)
        path.reset()
        for (i in 0..40) {
            val x = i / 40f
            val y = x.pow(gamma)
            val px = pad + x * w; val py = pad + h - y * h
            if (i == 0) path.moveTo(px, py) else path.lineTo(px, py)
        }
        c.drawPath(path, line)
    }
}
