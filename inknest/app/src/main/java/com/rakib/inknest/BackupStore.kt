package com.rakib.inknest

import android.content.Context
import java.io.File
import java.io.FileOutputStream
import java.text.DateFormat
import java.util.Date

/**
 * v8 step 8 — local backup + storage.
 *
 * Cloud backup (Google Drive) is NOT wired up: the app has no Drive SDK, no
 * Google sign-in and no OAuth client configured, and adding one would need
 * account setup outside this codebase. Backups therefore live in a versioned
 * folder on the phone (files/backups/<project-id>/), one .inknest zip per
 * version, keeping the newest [KEEP_VERSIONS]. A backup is the same file the
 * manual .inknest export writes, so it opens with the normal import.
 */
object BackupStore {
    /** Versions kept per project; older ones are deleted on the next backup. */
    const val KEEP_VERSIONS = 5
    /** Below this much free space the gallery and Settings warn the user. */
    const val LOW_STORAGE_BYTES = 500L * 1024 * 1024
    /** A project is auto-backed up at most this often (and only when changed). */
    private const val AUTO_MIN_GAP_MS = 3_600_000L

    data class BackupInfo(val file: File, val projectId: String, val name: String, val time: Long)
    data class CleanupResult(val tmpFiles: Int, val orphanFrames: Int, val bytesFreed: Long) {
        val total: Int get() = tmpFiles + orphanFrames
    }
    data class StorageInfo(val projectsBytes: Long, val backupsBytes: Long, val freeBytes: Long, val lastBackup: Long, val backupCount: Int)

    fun backupRoot(ctx: Context): File = File(ctx.filesDir, "backups").also { it.mkdirs() }
    private fun dirFor(ctx: Context, id: String): File = File(backupRoot(ctx), id).also { it.mkdirs() }

    fun listBackups(ctx: Context, id: String): List<File> =
        (File(backupRoot(ctx), id).listFiles { f -> f.isFile && f.name.endsWith(".inknest") } ?: emptyArray())
            .sortedByDescending { it.lastModified() }

    fun lastBackupTime(ctx: Context, id: String): Long = listBackups(ctx, id).firstOrNull()?.lastModified() ?: 0L

    fun lastBackupTimeAll(ctx: Context): Long =
        backupRoot(ctx).listFiles()?.flatMap { listBackups(ctx, it.name) }?.maxOfOrNull { it.lastModified() } ?: 0L

    /** All backups on the phone, newest first. The project name comes from the file name. */
    fun listAllBackups(ctx: Context): List<BackupInfo> {
        val out = ArrayList<BackupInfo>()
        backupRoot(ctx).listFiles()?.forEach { projDir ->
            if (!projDir.isDirectory) return@forEach
            listBackups(ctx, projDir.name).forEach { f ->
                val name = f.name.removeSuffix(".inknest").replace(Regex("_\\d{8}_\\d{6}$"), "").ifEmpty { projDir.name }
                out.add(BackupInfo(f, projDir.name, name, f.lastModified()))
            }
        }
        return out.sortedByDescending { it.time }
    }

    /** Writes one versioned backup of a project. Returns the backup file, or null on failure.
     *  RECHECK 2 — catches Throwable, not just Exception: an OutOfMemoryError
     *  while exporting used to escape backupAllNow and abort the remaining
     *  projects (autoBackup already wrapped it). */
    fun backupNow(ctx: Context, dir: File, name: String): File? {
        return try {
            val stamp = java.text.SimpleDateFormat("yyyyMMdd_HHmmss", java.util.Locale.US).format(Date())
            val dest = File(dirFor(ctx, dir.name), ImageUtil.safeName(name) + "_$stamp.inknest")
            val tmp = File(dest.path + ".tmp")
            FileOutputStream(tmp).use { ProjectStore.exportZip(dir, it) }
            if (!tmp.renameTo(dest)) { tmp.copyTo(dest, overwrite = true); tmp.delete() }
            prune(ctx, dir.name)
            dest
        } catch (_: Throwable) { null }
    }

    private fun prune(ctx: Context, id: String) {
        listBackups(ctx, id).drop(KEEP_VERSIONS).forEach { try { it.delete() } catch (_: Throwable) { } }
    }

    /** Backs up every project that is not trashed or damaged. Returns how many succeeded. */
    fun backupAllNow(ctx: Context): Int {
        var n = 0
        for (m in ProjectStore.list(ctx)) {
            if (m.trashed || m.damaged) continue
            if (backupNow(ctx, m.dir, m.name) != null) n++
        }
        return n
    }

    /** Automatic backup: any project changed since its last backup, at most once
     *  an hour per project. Called from the gallery, on a worker thread. */
    fun autoBackup(ctx: Context) {
        val now = System.currentTimeMillis()
        for (m in ProjectStore.list(ctx)) {
            if (m.trashed || m.damaged) continue
            val last = lastBackupTime(ctx, m.id)
            if (last == 0L || (m.modified > last && now - last > AUTO_MIN_GAP_MS)) {
                try { backupNow(ctx, m.dir, m.name) } catch (_: Throwable) { }
            }
        }
    }

    /** Restores a backup as a NEW project (the original is never overwritten).
     *  Returns the restored project's name, or null on failure.
     *  RECHECK 2 — catches Throwable, not just Exception: an OutOfMemoryError
     *  while unzipping used to escape and leave a half-imported project. */
    fun restore(ctx: Context, backup: BackupInfo): String? {
        return try {
            val id = backup.file.inputStream().use { ProjectStore.importZip(ctx, it) } ?: return null
            val meta = ProjectStore.readMeta(ProjectStore.dir(ctx, id)) ?: return null
            val base = meta.name + " " + ctx.getString(R.string.restored_suffix)
            // RECHECK 3 — restoring the same backup twice used to yield two
            // projects with the identical name ("… restored"): keep names
            // unique ("… restored 2", "… restored 3", …).
            val taken = ProjectStore.list(ctx).map { it.name }.toSet()
            var newName = base
            var n = 2
            while (newName in taken) { newName = "$base $n"; n++ }
            ProjectStore.rename(ProjectStore.dir(ctx, id), newName)
            newName
        } catch (_: Throwable) { null }
    }

    fun dirSize(f: File): Long {
        var total = 0L
        try {
            f.walkTopDown().forEach { if (it.isFile) total += it.length() }
        } catch (_: Exception) { }
        return total
    }

    fun totalProjectsSize(ctx: Context): Long = dirSize(ProjectStore.root(ctx))
    fun totalBackupsSize(ctx: Context): Long = dirSize(backupRoot(ctx))
    fun freeBytes(ctx: Context): Long = try { ctx.filesDir.freeSpace } catch (_: Exception) { Long.MAX_VALUE }
    fun isLowStorage(ctx: Context): Boolean = freeBytes(ctx) < LOW_STORAGE_BYTES

    fun storageInfo(ctx: Context): StorageInfo {
        val all = listAllBackups(ctx)
        return StorageInfo(totalProjectsSize(ctx), totalBackupsSize(ctx), freeBytes(ctx), all.firstOrNull()?.time ?: 0L, all.size)
    }

    /**
     * Removes leftover .tmp files from interrupted saves, timelapse frames in
     * folders that have no project.json at all (nothing left to restore there),
     * and timelapse frames past the recording cap in live projects.
     */
    fun cleanup(ctx: Context): CleanupResult {
        var tmpFiles = 0; var orphanFrames = 0; var freed = 0L
        val root = ProjectStore.root(ctx)
        try {
            root.walkTopDown().forEach { f ->
                if (!f.isFile) return@forEach
                if (f.name.endsWith(".tmp")) {
                    freed += f.length()
                    if (f.delete()) tmpFiles++
                }
            }
            root.listFiles()?.filter { it.isDirectory }?.forEach { projDir ->
                val meta = try { ProjectStore.readMeta(projDir) } catch (_: Exception) { null }
                val tlDir = File(projDir, "timelapse")
                if (meta == null && tlDir.exists()) {
                    // No project.json and no .bak: an interrupted create/import.
                    tlDir.walkTopDown().forEach { if (it.isFile && it.name.endsWith(".jpg")) { freed += it.length(); if (it.delete()) orphanFrames++ } }
                } else if (meta != null && tlDir.exists()) {
                    val frames = (tlDir.listFiles { f -> f.name.startsWith("f") && f.name.endsWith(".jpg") } ?: emptyArray()).sortedBy { it.name }
                    if (frames.size > Timelapse.MAX_FRAMES) {
                        frames.take(frames.size - Timelapse.MAX_FRAMES).forEach { if (it.delete()) { freed += it.length(); orphanFrames++ } }
                    }
                }
            }
        } catch (_: Exception) { }
        return CleanupResult(tmpFiles, orphanFrames, freed)
    }

    fun formatSize(bytes: Long): String = when {
        bytes < 1024 -> "$bytes B"
        bytes < 1024 * 1024 -> String.format(java.util.Locale.US, "%.1f KB", bytes / 1024f)
        bytes < 1024 * 1024 * 1024 -> String.format(java.util.Locale.US, "%.1f MB", bytes / (1024f * 1024f))
        else -> String.format(java.util.Locale.US, "%.1f GB", bytes / (1024f * 1024f * 1024f))
    }

    fun formatDateTime(time: Long): String =
        DateFormat.getDateTimeInstance(DateFormat.MEDIUM, DateFormat.SHORT).format(Date(time))
}
