package com.rakib.reelix.data

import android.net.Uri
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import java.security.MessageDigest

/**
 * Free demo titles. Nothing is stored inside the app: every video, picture and subtitle
 * streams from Wikimedia Commons, so an internet connection is needed to watch.
 *
 * Only titles under licenses that allow commercial use are listed here
 * (Creative Commons Attribution, Attribution-ShareAlike, CC0 or public domain).
 * Wikimedia Commons itself accepts only such free licenses. The license and author
 * shown in the app are also read live from the file's Commons page.
 */
enum class FreeKind(val label: String) {
    Movie("Movies"),
    Anime("Anime & Animation"),
    Series("Web Series"),
    Short("Shorts"),
}

data class FreeSub(val lang: String, val label: String)

data class FreeEpisode(
    val number: Int,
    val title: String,
    val file: String,
    val year: Int,
    val minutes: Int,
    val about: String,
    val license: String,
)

data class FreeTitle(
    val id: String,
    val title: String,
    val kinds: Set<FreeKind>,
    val year: Int,
    val minutes: Int,
    val genres: List<String>,
    val about: String,
    val credit: String,
    val license: String,
    val file: String,
    val audio: String = "English",
    val subs: List<FreeSub> = emptyList(),
    val episodes: List<FreeEpisode> = emptyList(),
) {
    val isSeries: Boolean get() = episodes.isNotEmpty()
    val image: String get() = Commons.thumb(file)
    val wideImage: String get() = Commons.thumb(file, 960)
    val meta: String
        get() = listOfNotNull(
            year.toString(),
            if (isSeries) "${episodes.size} episode${if (episodes.size == 1) "" else "s"}" else "$minutes min",
            genres.firstOrNull(),
        ).joinToString(" • ")

    fun fileFor(episode: Int): String = episodes.getOrNull(episode)?.file ?: file
}

/** Builds Wikimedia Commons addresses from a file name, the way Commons stores them. */
object Commons {
    private const val UPLOAD = "https://upload.wikimedia.org/wikipedia/commons"

    private fun key(file: String) = file.trim().replace(' ', '_')

    private fun hash(file: String): String {
        val bytes = MessageDigest.getInstance("MD5").digest(key(file).toByteArray(Charsets.UTF_8))
        return bytes.joinToString("") { "%02x".format(it) }
    }

    private fun enc(file: String): String = Uri.encode(key(file), "_-.()!,~")

    private fun dir(file: String): String {
        val h = hash(file)
        return "${h.substring(0, 1)}/${h.substring(0, 2)}"
    }

    fun original(file: String) = "$UPLOAD/${dir(file)}/${enc(file)}"

    /** A smaller copy that Commons makes for streaming (VP9 WebM). */
    fun transcode(file: String, height: Int) =
        "$UPLOAD/transcoded/${dir(file)}/${enc(file)}/${enc(file)}.${height}p.vp9.webm"

    fun thumb(file: String, width: Int = 640) =
        "$UPLOAD/thumb/${dir(file)}/${enc(file)}/${width}px--${enc(file)}.jpg"

    fun page(file: String) = "https://commons.wikimedia.org/wiki/File:${enc(file)}"

    fun subtitle(file: String, lang: String) =
        "https://commons.wikimedia.org/w/index.php?title=TimedText:${enc(file)}.$lang.srt&action=raw"

    /** Addresses to try in order: streaming copies first, the original file last. */
    fun sources(file: String, dataSaver: Boolean): List<String> {
        val list = if (dataSaver) {
            listOf(transcode(file, 480), transcode(file, 360), original(file))
        } else {
            listOf(transcode(file, 720), transcode(file, 480), original(file))
        }
        // Old Theora (.ogv) originals can't be decoded on Android, so only the copies work.
        return if (file.endsWith(".ogv", ignoreCase = true)) list.dropLast(1) else list
    }
}

object FreeCatalog {

    private const val BLENDER = "Blender Foundation / Blender Studio"
    private const val BY3 = "CC BY 3.0"
    private const val BY4 = "CC BY 4.0"

    val titles: List<FreeTitle> = listOf(
        FreeTitle(
            id = "sintel",
            title = "Sintel",
            kinds = setOf(FreeKind.Movie, FreeKind.Anime),
            year = 2010, minutes = 15,
            genres = listOf("Fantasy", "Adventure"),
            about = "A lone young woman crosses snowfields, deserts and markets to find the baby dragon " +
                "she once rescued and raised. A moving fantasy about loyalty, time and letting go.",
            credit = BLENDER, license = BY3,
            file = "Sintel movie 4K.webm",
        ),
        FreeTitle(
            id = "big-buck-bunny",
            title = "Big Buck Bunny",
            kinds = setOf(FreeKind.Movie, FreeKind.Anime),
            year = 2008, minutes = 10,
            genres = listOf("Comedy", "Family"),
            about = "A big, gentle rabbit just wants to enjoy a sunny day in the meadow, until three " +
                "small troublemakers go too far. Then he plans a very creative comeback.",
            credit = BLENDER, license = BY3,
            file = "Big Buck Bunny 4K.webm",
            audio = "No dialogue",
            subs = listOf(FreeSub("en", "English"), FreeSub("fr", "French")),
        ),
        FreeTitle(
            id = "tears-of-steel",
            title = "Tears of Steel",
            kinds = setOf(FreeKind.Movie),
            year = 2012, minutes = 12,
            genres = listOf("Sci-Fi", "Action"),
            about = "In a future Amsterdam, a team of scientists and fighters tries a risky plan to undo " +
                "a broken relationship that set off a war with giant robots. Live action with visual effects.",
            credit = BLENDER, license = BY3,
            file = "Tears of Steel 1080p.webm",
        ),
        FreeTitle(
            id = "cosmos-laundromat",
            title = "Cosmos Laundromat: First Cycle",
            kinds = setOf(FreeKind.Movie, FreeKind.Anime),
            year = 2015, minutes = 12,
            genres = listOf("Drama", "Fantasy"),
            about = "On a lonely island, a sheep who is tired of life meets a strange salesman " +
                "who offers him a different life, again and again.",
            credit = BLENDER, license = BY4,
            file = "Cosmos Laundromat - First Cycle - Official Blender Foundation release.webm",
        ),
        FreeTitle(
            id = "elephants-dream",
            title = "Elephants Dream",
            kinds = setOf(FreeKind.Movie, FreeKind.Anime),
            year = 2006, minutes = 11,
            genres = listOf("Sci-Fi", "Surreal"),
            about = "Two men wander through a giant, endless machine. One believes it is a wonderful world, " +
                "the other starts to doubt everything he is shown.",
            credit = "Orange Open Movie Project / Blender Foundation", license = "CC BY 2.5",
            file = "Elephants Dream (2006).webm",
        ),
        FreeTitle(
            id = "sprite-fright",
            title = "Sprite Fright",
            kinds = setOf(FreeKind.Movie, FreeKind.Anime),
            year = 2021, minutes = 10,
            genres = listOf("Horror comedy"),
            about = "A group of rowdy teenagers on a forest trip meet the cute little mushroom people " +
                "who live there. Cute does not mean harmless.",
            credit = BLENDER, license = BY4,
            file = "Sprite Fright - Blender Open Movie-full movie.webm",
        ),
        FreeTitle(
            id = "charge",
            title = "Charge",
            kinds = setOf(FreeKind.Movie, FreeKind.Anime),
            year = 2022, minutes = 4,
            genres = listOf("Action", "Thriller"),
            about = "In a cold, energy-starved world, an old man breaks into a heavily guarded " +
                "power station to steal the one thing he needs to keep going.",
            credit = BLENDER, license = BY4,
            file = "Charge - Blender Open Movie-full movie.webm",
        ),
        FreeTitle(
            id = "spring",
            title = "Spring",
            kinds = setOf(FreeKind.Anime),
            year = 2019, minutes = 8,
            genres = listOf("Fantasy"),
            about = "A shepherd girl and her dog face ancient spirits in the mountains to bring " +
                "the cycle of life back to their land.",
            credit = BLENDER, license = BY4,
            file = "Spring - Blender Open Movie.webm",
            audio = "No dialogue",
        ),
        FreeTitle(
            id = "coffee-run",
            title = "Coffee Run",
            kinds = setOf(FreeKind.Anime),
            year = 2020, minutes = 3,
            genres = listOf("Drama"),
            about = "Fueled by caffeine, a young woman races through the memories of a " +
                "relationship that just ended.",
            credit = BLENDER, license = BY4,
            file = "Coffee Run - Blender Open Movie-full movie.webm",
            audio = "No dialogue",
        ),
        FreeTitle(
            id = "wing-it",
            title = "Wing It!",
            kinds = setOf(FreeKind.Anime),
            year = 2023, minutes = 4,
            genres = listOf("Comedy"),
            about = "A rooster and a cat build a home-made rocket in a farmyard. " +
                "What could possibly go wrong?",
            credit = BLENDER, license = BY4,
            file = "WING IT! - Blender Open Movie-full movie.webm",
        ),
        FreeTitle(
            id = "glass-half",
            title = "Glass Half",
            kinds = setOf(FreeKind.Anime, FreeKind.Short),
            year = 2015, minutes = 3,
            genres = listOf("Comedy"),
            about = "Two art lovers in a gallery can't agree on anything, and their argument " +
                "gets wilder with every painting.",
            credit = BLENDER, license = BY4,
            file = "Glass Half - Blender Open Movie-full movie.webm",
            subs = listOf(FreeSub("fr", "French")),
        ),

        // ---------- web series ----------
        FreeTitle(
            id = "caminandes",
            title = "Caminandes",
            kinds = setOf(FreeKind.Series, FreeKind.Anime),
            year = 2013, minutes = 7,
            genres = listOf("Comedy", "Family"),
            about = "Koro the llama lives in Patagonia and always finds a way to the greener grass, " +
                "whatever stands in his way. A short comedy series.",
            credit = BLENDER, license = BY3,
            file = "Caminandes- Llama Drama - Short Movie.ogv",
            audio = "No dialogue",
            episodes = listOf(
                FreeEpisode(
                    1, "Llama Drama", "Caminandes- Llama Drama - Short Movie.ogv", 2013, 2,
                    "Koro wants to cross a road, but the road has other plans.", BY3,
                ),
                FreeEpisode(
                    2, "Gran Dillama", "Caminandes, Gran Dillama - Blender Foundation.webm", 2013, 3,
                    "The grass on the other side of the fence looks so much better.", BY3,
                ),
                FreeEpisode(
                    3, "Llamigos", "Caminandes 3 - Llamigos - Blender Animated Short.webm", 2016, 3,
                    "Winter is hard, and Koro meets a penguin who wants the same berries.", BY4,
                ),
            ),
        ),
        FreeTitle(
            id = "pepper-carrot",
            title = "Pepper & Carrot",
            kinds = setOf(FreeKind.Series, FreeKind.Anime),
            year = 2017, minutes = 4,
            genres = listOf("Fantasy", "Comedy"),
            about = "A young witch named Pepper and her cat Carrot get into magical trouble. " +
                "An anime-style motion comic made by the Morevna Project from the free comic by David Revoy.",
            credit = "Morevna Project, based on Pepper&Carrot by David Revoy", license = BY4,
            file = "Morevna Project - Pepper&Carrot (animated comic) - Episode 6 - The Potion Contest.webm",
            subs = listOf(FreeSub("fr", "French"), FreeSub("it", "Italian"), FreeSub("eo", "Esperanto")),
            episodes = listOf(
                FreeEpisode(
                    6, "The Potion Contest",
                    "Morevna Project - Pepper&Carrot (animated comic) - Episode 6 - The Potion Contest.webm",
                    2017, 4, "Pepper enters a potion contest to win a big prize, but her potion has a mind of its own.", BY4,
                ),
            ),
        ),

        // ---------- shorts (short clips for the vertical feed) ----------
        FreeTitle(
            id = "daily-dweebs",
            title = "The Daily Dweebs",
            kinds = setOf(FreeKind.Short, FreeKind.Anime),
            year = 2017, minutes = 1,
            genres = listOf("Comedy"),
            about = "A very excited little dog and a very busy day.",
            credit = BLENDER, license = BY4,
            file = "The Daily Dweebs - Blender Open Movie-full movie.webm",
            audio = "No dialogue",
        ),
        shortClip("gokak", "Gokak Falls", "A wide river drops over a horseshoe cliff in Karnataka, India.", "Gokak waterfalls video.webm"),
        shortClip("eidfjord", "Eidfjord Waterfall", "Cold water rushing down the rocks of a Norwegian fjord.", "Eidfjord waterfall.webm"),
        shortClip("furong", "Furong Waterfall", "A tall curtain of water in green hills.", "Furong waterfall.webm"),
        shortClip("varkala", "Varkala Beach", "Waves rolling onto the cliffs and sand of Varkala, Kerala.", "Varkala Beach.webm"),
        shortClip("san-ramon", "San Ramon Falls", "A small waterfall in a quiet park.", "San Ramon Waterfall Park 1 2016-05-15.webm"),
        shortClip("norrkoping", "City Waterfall", "Water roaring through the old industrial quarter of Norrköping, Sweden.", "Waterfall in the industrial part of Norrköping (1)..webm"),
    )

    private fun shortClip(id: String, title: String, about: String, file: String) = FreeTitle(
        id = id,
        title = title,
        kinds = setOf(FreeKind.Short),
        year = 2016, minutes = 1,
        genres = listOf("Nature"),
        about = about,
        credit = "Wikimedia Commons contributor",
        license = "Free license (see source)",
        file = file,
        audio = "Natural sound",
    )

    /** Gentle titles with no scary or violent scenes, for Kids profiles. */
    private val kidIds = setOf(
        "big-buck-bunny", "spring", "coffee-run", "wing-it", "glass-half", "caminandes", "pepper-carrot", "daily-dweebs",
        "gokak", "eidfjord", "furong", "varkala", "san-ramon", "norrkoping",
    )

    fun forKids(t: FreeTitle): Boolean = t.id in kidIds

    /** Titles the current profile may see. */
    val visible: List<FreeTitle> get() = if (KidsMode.on) titles.filter(::forKids) else titles

    fun byId(id: String?): FreeTitle? = titles.firstOrNull { it.id == id }

    fun of(kind: FreeKind): List<FreeTitle> = visible.filter { kind in it.kinds }

    val featured: List<FreeTitle>
        get() = (
            if (KidsMode.on) listOf("big-buck-bunny", "caminandes", "pepper-carrot", "wing-it", "spring")
            else listOf("sintel", "sprite-fright", "tears-of-steel", "caminandes", "charge", "pepper-carrot")
            ).mapNotNull { byId(it) }

    /** Titles to suggest under a video. */
    fun related(current: FreeTitle?): List<FreeTitle> {
        val pool = visible.filter { it.id != current?.id && (FreeKind.Short !in it.kinds || it.isSeries) }
        if (current == null) return pool
        val same = pool.filter { t -> t.kinds.any { it in current.kinds } }
        return (same + pool).distinctBy { it.id }
    }

    /** Address used as the history key and for "Continue watching". */
    fun keyFor(title: FreeTitle, episode: Int): String = Commons.original(title.fileFor(episode))
}

/** On while a Kids profile is in use. Screens hide everything that isn't kid-friendly. */
object KidsMode {
    var on by mutableStateOf(false)
}
