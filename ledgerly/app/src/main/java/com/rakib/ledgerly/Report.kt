package com.rakib.ledgerly

import android.graphics.Paint
import android.graphics.Typeface
import android.graphics.pdf.PdfDocument
import java.io.OutputStream
import java.time.YearMonth

/** A clean one-month report as a PDF: totals, categories with bars, and every expense. */
object MonthPdf {
    fun write(out: OutputStream, ym: YearMonth) {
        val doc = PdfDocument()
        val w = 595; val h = 842; val m = 40f
        val list = Store.expenses.filter { it.month == ym }.sortedBy { it.time }
        val spent = list.total()
        val income = Money.incomeIn(ym)
        val navy = 0xFF1F3A6E.toInt(); val gold = 0xFFD9A441.toInt(); val ink = 0xFF1C2140.toInt(); val muted = 0xFF6B7080.toInt(); val line = 0xFFE6E2D8.toInt()
        val title = Paint(Paint.ANTI_ALIAS_FLAG).apply { textSize = 22f; color = ink; typeface = Typeface.create(Typeface.DEFAULT, Typeface.BOLD) }
        val h2 = Paint(Paint.ANTI_ALIAS_FLAG).apply { textSize = 13f; color = ink; typeface = Typeface.create(Typeface.DEFAULT, Typeface.BOLD) }
        val body = Paint(Paint.ANTI_ALIAS_FLAG).apply { textSize = 10.5f; color = ink }
        val small = Paint(Paint.ANTI_ALIAS_FLAG).apply { textSize = 9.5f; color = muted }
        val right = Paint(body).apply { textAlign = Paint.Align.RIGHT }
        val fill = Paint(Paint.ANTI_ALIAS_FLAG)
        var pageNo = 0
        var page = doc.startPage(PdfDocument.PageInfo.Builder(w, h, ++pageNo).create())
        var c = page.canvas
        var y = m

        fun newPage() {
            doc.finishPage(page)
            page = doc.startPage(PdfDocument.PageInfo.Builder(w, h, ++pageNo).create())
            c = page.canvas
            y = m
        }

        // header band
        fill.color = navy; c.drawRect(0f, 0f, w.toFloat(), 8f, fill)
        fill.color = gold; c.drawRect(0f, 8f, w * 0.35f, 11f, fill)
        y += 18f
        c.drawText("Ledgerly", m, y, small)
        y += 26f
        c.drawText(S.monthReport + " · " + monthTitle(ym), m, y, title)
        y += 30f

        // totals
        val boxW = (w - m * 2 - 20f) / 3f
        listOf(S.spentThisMonth to money(spent), S.incomeThisMonth to money(income), S.savedThisMonth to money(income - spent)).forEachIndexed { i, (k, v) ->
            val x = m + i * (boxW + 10f)
            fill.color = 0xFFF5F2EA.toInt(); c.drawRoundRect(x, y, x + boxW, y + 52f, 10f, 10f, fill)
            c.drawText(k, x + 12f, y + 20f, small)
            c.drawText(v, x + 12f, y + 40f, h2)
        }
        y += 76f

        // categories
        c.drawText(S.byCategory, m, y, h2); y += 16f
        val byCat = list.groupBy { Category.of(it.category) }.map { it.key to it.value.total() }.sortedByDescending { it.second }
        val maxV = byCat.maxOfOrNull { it.second } ?: 1.0
        byCat.forEach { (cat, v) ->
            c.drawText(S.categoryName(cat), m, y + 10f, body)
            val bx = m + 150f; val bw = w - m - 90f - bx
            fill.color = line; c.drawRoundRect(bx, y + 3f, bx + bw, y + 11f, 4f, 4f, fill)
            fill.color = navy; c.drawRoundRect(bx, y + 3f, bx + (bw * (v / maxV)).toFloat().coerceAtLeast(4f), y + 11f, 4f, 4f, fill)
            c.drawText(money(v), (w - m), y + 10f, right)
            y += 20f
        }
        y += 14f

        // every expense
        c.drawText(S.allExpenses, m, y, h2); y += 18f
        list.forEach { e ->
            if (y > h - m - 20f) newPage()
            c.drawText(dateShort(e.date), m, y, small)
            val name = e.item.ifBlank { S.categoryName(Category.of(e.category)) }
            c.drawText(if (name.length > 44) name.take(43) + "…" else name, m + 70f, y, body)
            c.drawText(S.categoryName(Category.of(e.category)), m + 330f, y, small)
            c.drawText(money(e.shown), (w - m), y, right)
            fill.color = line; c.drawRect(m, y + 5f, w - m, y + 5.6f, fill)
            y += 18f
        }
        if (list.isEmpty()) c.drawText(S.noData, m, y, small)
        doc.finishPage(page)
        doc.writeTo(out)
        doc.close()
    }
}
