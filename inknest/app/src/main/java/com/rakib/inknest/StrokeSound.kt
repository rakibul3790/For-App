package com.rakib.inknest

import android.content.Context
import android.media.AudioAttributes
import android.media.AudioFormat
import android.media.AudioTrack
import android.media.MediaPlayer
import android.net.Uri

/**
 * Soft drawing sounds, made on the fly (no audio files needed): a gritty scratch for pencils and
 * charcoal, a smooth glide for pens, a soft swish for paint and a rubbery rub for erasers.
 * Loudness follows how fast the pen moves. A custom sound file can be used instead.
 */
class StrokeSound(private val ctx: Context) {
    enum class Voice { PENCIL, CHARCOAL, PEN, BRUSH, ERASER, SOFT }

    @Volatile var enabled = true
    @Volatile var volume = 0.5f
    @Volatile private var voice = Voice.PENCIL
    @Volatile private var target = 0f
    @Volatile private var active = false
    private val lock = java.lang.Object()
    private var thread: Thread? = null
    @Volatile private var running = false
    private var player: MediaPlayer? = null
    private var customUri: String? = null
    /** True once a custom sound has loaded and can play. */
    @Volatile var customReady = false
        private set
    /** True if the custom sound file could not be loaded (bad URI, lost permission, corrupt file). */
    @Volatile var customFailed = false
        private set

    fun setCustom(uri: String?) {
        if (uri == customUri) return
        customUri = uri
        customReady = false
        customFailed = false
        player?.release(); player = null
        if (uri != null) try {
            player = MediaPlayer().apply {
                setAudioAttributes(AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build())
                // prepareAsync: prepare() blocks the calling (UI) thread on large/remote files.
                setOnPreparedListener {
                    customReady = true
                    if (active) { try { if (!isPlaying) start() } catch (_: Throwable) { } }
                }
                setOnErrorListener { _, _, _ -> customReady = false; customFailed = true; true }
                setDataSource(ctx, Uri.parse(uri)); isLooping = true
                prepareAsync()
                setVolume(0f, 0f)
            }
        } catch (e: Throwable) { player = null; customFailed = true }
    }

    fun voiceFor(b: Brush, kind: ToolKind): Voice = when {
        kind == ToolKind.ERASE -> Voice.ERASER
        kind == ToolKind.SMUDGE -> Voice.SOFT
        b.category == "charcoal" -> Voice.CHARCOAL
        b.category == "sketch" || b.category == "shading" || b.id == "color_pencil" -> Voice.PENCIL
        b.category == "ink" -> Voice.PEN
        else -> Voice.BRUSH
    }

    fun start(v: Voice) {
        if (!enabled || volume <= 0.01f) return
        voice = v
        target = 0f
        active = true
        val p = player
        if (p != null && !customFailed) {
            // With prepareAsync() the player may not be ready yet; starting it would throw.
            // A failed custom sound (customFailed) must fall through to the built-in synth
            // instead of silencing every stroke.
            if (!customReady) return
            try { if (!p.isPlaying) p.start() } catch (_: Throwable) { }
            return
        }
        ensureThread()
        synchronized(lock) { lock.notifyAll() }
    }

    fun speed(pxPerSec: Float) {
        if (!active) return
        target = (pxPerSec / 900f).coerceIn(0f, 1f)
        player?.let { val v = target * volume; try { it.setVolume(v, v) } catch (_: Throwable) { } }
    }

    fun stop() {
        active = false
        target = 0f
        player?.let { try { it.setVolume(0f, 0f); if (it.isPlaying) it.pause() } catch (_: Throwable) { } }
    }

    fun release() {
        running = false
        synchronized(lock) { lock.notifyAll() }
        try { thread?.join(500) } catch (_: InterruptedException) { }
        thread = null
        try { player?.release() } catch (_: Throwable) { }
        player = null
    }

    private fun ensureThread() {
        if (thread?.isAlive == true) return
        running = true
        thread = Thread({ loop() }, "InkNestSound").apply { isDaemon = true; start() }
    }

    private fun loop() {
        val rate = 22050
        val min = AudioTrack.getMinBufferSize(rate, AudioFormat.CHANNEL_OUT_MONO, AudioFormat.ENCODING_PCM_16BIT)
        val track = try {
            AudioTrack.Builder()
                .setAudioAttributes(AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build())
                .setAudioFormat(AudioFormat.Builder().setSampleRate(rate).setEncoding(AudioFormat.ENCODING_PCM_16BIT).setChannelMask(AudioFormat.CHANNEL_OUT_MONO).build())
                .setBufferSizeInBytes(maxOf(min, 2048))
                .setTransferMode(AudioTrack.MODE_STREAM)
                .build()
        } catch (e: Throwable) { return }
        val buf = ShortArray(256)
        val rnd = java.util.Random()
        var lp1 = 0f; var lp2 = 0f; var env = 0f; var grain = 1f; var grainLeft = 0; var idle = 0
        try {
            track.play()
            while (running) {
                if (!active && env < 0.0005f) {
                    idle++
                    if (idle > 40) {
                        track.pause(); track.flush()
                        synchronized(lock) { while (running && !active) lock.wait(2000) }
                        if (!running) break
                        idle = 0
                        track.play()
                    }
                } else idle = 0
                val v = voice
                // filter settings per voice: (fast lowpass, slow lowpass, loudness, grit)
                val a1: Float; val a2: Float; val gain: Float; val grit: Float
                when (v) {
                    Voice.PENCIL -> { a1 = 0.75f; a2 = 0.12f; gain = 0.55f; grit = 0.8f }
                    Voice.CHARCOAL -> { a1 = 0.55f; a2 = 0.08f; gain = 0.6f; grit = 0.95f }
                    Voice.PEN -> { a1 = 0.25f; a2 = 0.05f; gain = 0.35f; grit = 0.2f }
                    Voice.BRUSH -> { a1 = 0.15f; a2 = 0.03f; gain = 0.3f; grit = 0.1f }
                    Voice.ERASER -> { a1 = 0.12f; a2 = 0.02f; gain = 0.5f; grit = 0.5f }
                    Voice.SOFT -> { a1 = 0.08f; a2 = 0.02f; gain = 0.22f; grit = 0.1f }
                }
                val tgt = if (active) target else 0f
                val vol = volume
                for (i in buf.indices) {
                    env += (tgt - env) * (if (tgt > env) 0.004f else 0.0015f)
                    if (grainLeft-- <= 0) { grain = 1f - grit * rnd.nextFloat() * rnd.nextFloat(); grainLeft = 20 + rnd.nextInt(60) }
                    val w = rnd.nextFloat() * 2f - 1f
                    lp1 += a1 * (w - lp1)
                    lp2 += a2 * (lp1 - lp2)
                    val band = lp1 - lp2
                    val s = band * env * gain * grain * vol * 1.6f
                    buf[i] = (s.coerceIn(-1f, 1f) * 12000).toInt().toShort()
                }
                track.write(buf, 0, buf.size)
            }
        } catch (_: Throwable) {
        } finally {
            try { track.stop() } catch (_: Throwable) { }
            track.release()
        }
    }
}
