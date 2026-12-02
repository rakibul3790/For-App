package com.rakib.reelix.ui.widget

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.drawable.BitmapDrawable
import android.widget.RemoteViews
import coil.imageLoader
import coil.request.ImageRequest
import coil.request.SuccessResult
import com.rakib.reelix.MainActivity
import com.rakib.reelix.R
import com.rakib.reelix.SL
import com.rakib.reelix.data.WatchEntry
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

/** Home screen widget: the last video you were watching, one tap to carry on. */
class ContinueWidget : AppWidgetProvider() {

    override fun onUpdate(context: Context, appWidgetManager: AppWidgetManager, appWidgetIds: IntArray) {
        render(context.applicationContext, appWidgetManager, appWidgetIds)
    }

    companion object {
        private const val PREFS = "widget"
        const val ACTION_RESUME = "com.rakib.reelix.RESUME"
        const val EXTRA_KEY = "resume_key"
        const val EXTRA_TITLE = "resume_title"
        const val EXTRA_SUBTITLE = "resume_subtitle"
        const val EXTRA_IMAGE = "resume_image"

        private var lastKey: String? = null
        private var lastWrite = 0L
        @Volatile private var bitmapFor: String? = null
        @Volatile private var bitmap: Bitmap? = null
        @Volatile private var loading: String? = null

        /** Called while a video plays. Writes at most every 20 seconds for the same video. */
        fun remember(context: Context, entry: WatchEntry, finished: Boolean) {
            val app = context.applicationContext
            val prefs = app.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            if (finished) {
                if (prefs.getString("key", null) == entry.key) {
                    prefs.edit().clear().apply()
                    lastKey = null
                    refresh(app)
                }
                return
            }
            val now = System.currentTimeMillis()
            if (entry.key == lastKey && now - lastWrite < 20_000) return
            lastKey = entry.key
            lastWrite = now
            prefs.edit()
                .putString("key", entry.key)
                .putString("title", entry.title)
                .putString("subtitle", entry.subtitle)
                .putString("image", entry.image)
                .putLong("position", entry.position)
                .putLong("duration", entry.duration)
                .apply()
            refresh(app)
        }

        fun refresh(context: Context) {
            try {
                val manager = AppWidgetManager.getInstance(context) ?: return
                val ids = manager.getAppWidgetIds(ComponentName(context, ContinueWidget::class.java))
                if (ids.isNotEmpty()) render(context, manager, ids)
            } catch (_: Exception) {
            }
        }

        private fun render(context: Context, manager: AppWidgetManager, ids: IntArray) {
            val prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            val key = prefs.getString("key", null)
            val views = RemoteViews(context.packageName, R.layout.widget_continue)
            val intent = Intent(context, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            if (key == null) {
                views.setTextViewText(R.id.widget_title, context.getString(R.string.widget_empty))
                views.setTextViewText(R.id.widget_subtitle, context.getString(R.string.widget_empty_hint))
                views.setProgressBar(R.id.widget_progress, 1000, 0, false)
                views.setImageViewResource(R.id.widget_image, R.drawable.ic_logo)
            } else {
                val title = prefs.getString("title", "") ?: ""
                val subtitle = prefs.getString("subtitle", "") ?: ""
                val image = prefs.getString("image", null)
                val position = prefs.getLong("position", 0)
                val duration = prefs.getLong("duration", 0)
                val left = ((duration - position) / 60_000).coerceAtLeast(0)
                views.setTextViewText(R.id.widget_title, title)
                views.setTextViewText(
                    R.id.widget_subtitle,
                    listOf(subtitle, if (duration > 0) "$left min left" else "").filter { it.isNotBlank() }.joinToString("  •  "),
                )
                val progress = if (duration > 0) ((position * 1000) / duration).toInt().coerceIn(0, 1000) else 0
                views.setProgressBar(R.id.widget_progress, 1000, progress, false)
                val bmp = bitmap
                if (image != null && bitmapFor == image && bmp != null) {
                    views.setImageViewBitmap(R.id.widget_image, bmp)
                } else {
                    views.setImageViewResource(R.id.widget_image, R.drawable.ic_logo)
                    if (image != null) loadImage(context, image)
                }
                intent.action = ACTION_RESUME
                intent.putExtra(EXTRA_KEY, key)
                intent.putExtra(EXTRA_TITLE, title)
                intent.putExtra(EXTRA_SUBTITLE, subtitle)
                intent.putExtra(EXTRA_IMAGE, image)
            }
            val pending = PendingIntent.getActivity(
                context,
                7,
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
            )
            views.setOnClickPendingIntent(R.id.widget_root, pending)
            manager.updateAppWidget(ids, views)
        }

        private fun loadImage(context: Context, image: String) {
            if (loading == image) return
            loading = image
            SL.appScope.launch(Dispatchers.IO) {
                try {
                    val request = ImageRequest.Builder(context)
                        .data(image)
                        .size(320, 180)
                        .allowHardware(false)
                        .build()
                    val result = context.imageLoader.execute(request)
                    val bmp = ((result as? SuccessResult)?.drawable as? BitmapDrawable)?.bitmap
                    if (bmp != null) {
                        bitmap = bmp
                        bitmapFor = image
                        refresh(context)
                    }
                } catch (_: Exception) {
                } finally {
                    if (loading == image) loading = null
                }
            }
        }
    }
}
