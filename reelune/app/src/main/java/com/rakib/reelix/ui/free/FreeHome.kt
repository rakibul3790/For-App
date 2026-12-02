package com.rakib.reelix.ui.free

import com.rakib.reelix.ui.LocalNavBarSpace
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyListScope
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.compose.AsyncImage
import com.rakib.reelix.R
import com.rakib.reelix.data.FreeCatalog
import com.rakib.reelix.data.FreeKind
import com.rakib.reelix.data.FreeTitle
import com.rakib.reelix.data.Remote
import com.rakib.reelix.ui.common.openLink
import com.rakib.reelix.ui.online.StyledCard
import com.rakib.reelix.ui.online.categoryRow
import com.rakib.reelix.data.WatchEntry
import com.rakib.reelix.player.Playback
import com.rakib.reelix.ui.Nav
import com.rakib.reelix.ui.common.BackTopBar
import com.rakib.reelix.ui.common.SectionHeader
import com.rakib.reelix.ui.theme.OnAccent
import com.rakib.reelix.ui.theme.Accent
import com.rakib.reelix.ui.theme.Accent2
import com.rakib.reelix.ui.theme.AppLook
import com.rakib.reelix.ui.theme.Bg
import com.rakib.reelix.ui.theme.BrandBrush
import com.rakib.reelix.ui.theme.Gold
import com.rakib.reelix.ui.theme.OnHero
import com.rakib.reelix.ui.theme.Surface1
import com.rakib.reelix.ui.theme.Surface2
import com.rakib.reelix.ui.theme.TextDim
import com.rakib.reelix.ui.theme.TextMain
import kotlinx.coroutines.delay

/** The free categories shown as tabs on Home. A null kind is "For You", a mix of everything. */
data class FreeTab(val title: String, val kind: FreeKind?, val catId: String? = null)

val freeTabs = listOf(
    FreeTab("For You", null),
    FreeTab("Movies", FreeKind.Movie),
    FreeTab("Series", FreeKind.Series),
    FreeTab("Anime", FreeKind.Anime),
    FreeTab("Classics", FreeKind.Classic),
    FreeTab("Docs", FreeKind.Documentary),
)

/**
 * The Home tabs: "For You", then the categories Studio marked as tabs, then the built-in kinds
 * that have something to show (unless Studio turned those off).
 */
fun currentFreeTabs(): List<FreeTab> {
    val cfg = Remote.config
    val kinds = if (cfg.builtInTabs) freeTabs.drop(1).filter { t -> t.kind != null && FreeCatalog.of(t.kind).isNotEmpty() } else emptyList()
    val used = mutableSetOf<FreeKind>()
    // A Studio category with the same name as a built-in tab (like "Movies") becomes one tab
    // showing both, instead of two tabs with the same name. Empty categories get no tab.
    val cats = Remote.categories.filter { it.asTab }.mapNotNull { c ->
        val same = freeTabs.drop(1).firstOrNull { it.title.equals(c.name.trim(), ignoreCase = true) }?.kind
            ?.takeIf { cfg.builtInTabs && FreeCatalog.of(it).isNotEmpty() }
        if (same != null) used += same
        val tab = FreeTab(c.name, same, c.id)
        tab.takeIf { it.titles().isNotEmpty() }
    }
    return (listOf(freeTabs[0]) + cats + kinds.filter { it.kind !in used }).distinctBy { it.title.lowercase() }
}

/** Everything a tab shows: its Studio category, its built-in kind, or both. */
fun FreeTab.titles(): List<FreeTitle> {
    val fromCat = catId?.let { Remote.titlesIn(it) }.orEmpty()
    val fromKind = kind?.let { FreeCatalog.of(it) }.orEmpty()
    return (fromCat + fromKind).distinctBy { it.id }
}

/** One slide of the big banner: a title, or a banner made in Studio. */
private data class HeroSlide(
    val key: String,
    val image: String,
    val title: String,
    val meta: String,
    val line: String,
    val playLabel: String,
    val free: Boolean,
    val onClick: (android.content.Context) -> Unit,
)

private fun FreeTitle.slide() = HeroSlide(
    key = id,
    image = wideImage,
    title = title,
    meta = meta,
    line = genres.take(3).joinToString("  •  "),
    playLabel = if (isSeries) "Play episode 1" else "Play",
    free = !online,
    onClick = { Playback.playFree(this) },
)

/** The banner at the top of a free tab. */
fun LazyListScope.freeHeroItem(tab: FreeTab? = null) {
    val kind = tab?.kind
    val cat = tab?.catId
    item(key = "free-hero-${cat ?: kind?.name ?: "all"}") {
        val cfg = Remote.config
        val slides: List<HeroSlide> = when {
            cat != null || kind != null -> tab!!.titles().sortedByDescending { it.featured }.take(6).map { it.slide() }
            cfg.heroSource == "off" -> emptyList()
            cfg.heroSource == "banners" && Remote.banners.isNotEmpty() -> Remote.banners.map { b ->
                val target = FreeCatalog.byId("o_${b.titleId}")
                HeroSlide(
                    key = "banner-${b.id}",
                    image = b.image,
                    title = b.title.ifBlank { target?.title.orEmpty() },
                    meta = target?.meta.orEmpty(),
                    line = b.subtitle,
                    playLabel = if (target != null) (if (target.isSeries) "Play episode 1" else "Play") else "Open",
                    free = false,
                    onClick = { ctx ->
                        when {
                            target != null -> Playback.playFree(target)
                            b.link.isNotBlank() -> ctx.openLink(b.link)
                        }
                    },
                )
            }
            else -> FreeCatalog.featured.map { it.slide() }
        }
        if (slides.isNotEmpty()) FreeHero(slides) else Spacer(Modifier.statusBarsPadding().height(110.dp))
    }
}

private fun LazyListScope.freeRow(key: String, title: String, list: List<FreeTitle>, onSeeAll: (() -> Unit)?) {
    if (list.isEmpty()) return
    item(key = key) {
        Column {
            SectionHeader(title, onSeeAll = onSeeAll)
            LazyRow(
                contentPadding = PaddingValues(horizontal = 16.dp),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
            ) {
                items(list, key = { "$key-${it.id}" }) { t -> FreeWideCard(t, width = 228.dp) { Playback.playFree(t) } }
            }
        }
    }
}

/** Genre rows, built from what the catalog really has (only genres with enough titles). */
private val genreGroups = listOf(
    "Comedy" to setOf("Comedy", "Horror comedy"),
    "Horror & mystery" to setOf("Horror", "Mystery", "Thriller", "Film noir", "Crime"),
    "Sci-fi & fantasy" to setOf("Sci-Fi", "Fantasy", "Surreal"),
    "Action & adventure" to setOf("Action", "Adventure", "Western"),
    "Family" to setOf("Family", "Animation"),
    "Silent era" to setOf("Silent"),
)

/** The rows of a free tab. */
fun LazyListScope.freeRowItems(nav: Nav, tab: FreeTab? = null, history: List<WatchEntry> = emptyList()) {
    val kind = tab?.kind
    val catId = tab?.catId
    val cfg = Remote.config
    if (kind == null && catId == null) {
        // "Because you watched": more like the free title watched last.
        val last = history.asSequence().mapNotNull { FreeCatalog.byKey(it.key)?.first }.firstOrNull { FreeKind.Short !in it.kinds || it.isSeries }
        if (last != null && cfg.features.becauseYouWatched) {
            val more = FreeCatalog.related(last).take(12)
            if (more.size >= 2) freeRow("free-because-${last.id}", "Because you watched ${last.title}", more, null)
        }
        // Rows for the categories made in Studio, in their order.
        Remote.categories.filter { it.onHome }.forEach { c -> categoryRow(nav, c) }
        val shorts = FreeCatalog.of(FreeKind.Short)
        if (shorts.isNotEmpty() && cfg.features.shortsRow) item(key = "free-shorts") {
            Column {
                SectionHeader("Shorts", onSeeAll = nav::shorts)
                LazyRow(
                    contentPadding = PaddingValues(horizontal = 16.dp),
                    horizontalArrangement = Arrangement.spacedBy(10.dp),
                ) {
                    items(shorts, key = { it.id }) { t -> ShortCard(t) { nav.shorts() } }
                }
            }
        }
        if (cfg.builtInRows) {
            val homeNames = Remote.categories.filter { it.onHome && Remote.titlesIn(it.id).isNotEmpty() }.map { it.name.trim().lowercase() }.toSet()
            listOf(FreeKind.Movie, FreeKind.Series, FreeKind.Anime, FreeKind.Classic, FreeKind.Documentary).forEach { k ->
                // Don't show two rows with the same name when Studio has a category called the same.
                val name = if (k.label.lowercase() in homeNames) "Free ${k.label.lowercase()}" else k.label
                freeRow("free-${k.name}", name, FreeCatalog.of(k).sortedByDescending { it.featured }) { nav.freeList(k) }
            }
        }
        if (cfg.genreRows) {
            genreGroups.forEach { (name, set) ->
                val list = FreeCatalog.visible.filter { t -> FreeKind.Short !in t.kinds && t.genres.any { it in set } }
                if (list.size >= 3) freeRow("free-g-$name", name, list, null)
            }
        }
    } else {
        val all = tab!!.titles()
        val label = if (catId != null) tab?.title.orEmpty() else (kind ?: FreeKind.Movie).label
        val style = catId?.let { Remote.category(it)?.style } ?: "wide"
        if (cfg.genreRows) genreGroups.forEach { (name, set) ->
            val list = all.filter { t -> t.genres.any { it in set } }
            if (list.size >= 2 && list.size < all.size) freeRow("free-${catId ?: kind}-g-$name", name, list, null)
        }
        if (all.isNotEmpty()) item(key = "free-${catId ?: kind}-all-head") {
            SectionHeader(
                "All ${label.lowercase()}",
                onSeeAll = { if (catId != null) nav.category(catId) else nav.freeList(kind ?: FreeKind.Movie) },
            )
        }
        val perRow = if (style == "poster") 3 else 2
        items(all.chunked(perRow), key = { row -> "free-${catId ?: kind}-all-${row.first().id}" }) { row ->
            Row(
                Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 6.dp),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
            ) {
                row.forEach { t -> Box(Modifier.weight(1f)) { StyledCard(style, t, inRow = false) { Playback.playFree(t) } } }
                repeat(perRow - row.size) { Spacer(Modifier.weight(1f)) }
            }
        }
        if (all.isEmpty()) item(key = "free-${catId ?: kind}-empty") {
            Text(
                "Nothing here for this profile yet.",
                color = TextDim,
                style = MaterialTheme.typography.bodyMedium,
                modifier = Modifier.padding(24.dp),
            )
        }
    }
}

@OptIn(ExperimentalFoundationApi::class)
@Composable
private fun FreeHero(items: List<HeroSlide>) {
    val context = androidx.compose.ui.platform.LocalContext.current
    if (items.isEmpty()) return
    val pager = rememberPagerState(pageCount = { items.size })
    LaunchedEffect(pager, items.size) {
        while (true) {
            delay(6000)
            if (!pager.isScrollInProgress) pager.animateScrollToPage((pager.currentPage + 1) % items.size)
        }
    }
    Box(
        Modifier
            .fillMaxWidth()
            .height(500.dp),
    ) {
        HorizontalPager(state = pager, modifier = Modifier.fillMaxSize()) { page ->
            val t = items[page]
            Box(
                Modifier
                    .fillMaxSize()
                    .clickable { t.onClick(context) },
            ) {
                AsyncImage(t.image, t.title, contentScale = ContentScale.Crop, modifier = Modifier.fillMaxSize())
                Box(
                    Modifier
                        .fillMaxSize()
                        .background(
                            Brush.verticalGradient(
                                0f to (if (AppLook.palette.light) Color.Black.copy(alpha = 0.35f) else Bg.copy(alpha = 0.6f)),
                                0.25f to Color.Transparent,
                                0.5f to Color.Transparent,
                                0.8f to Bg.copy(alpha = 0.88f),
                                1f to Bg,
                            ),
                        ),
                )
                Column(
                    Modifier
                        .align(Alignment.BottomCenter)
                        .fillMaxWidth()
                        .padding(start = 20.dp, end = 20.dp, bottom = 34.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                ) {
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
                        if (t.free) FreePill()
                        if (t.meta.isNotBlank()) Text(t.meta, color = OnHero.copy(alpha = 0.85f), fontSize = 13.sp)
                    }
                    Spacer(Modifier.height(8.dp))
                    Text(
                        t.title,
                        color = OnHero,
                        style = MaterialTheme.typography.headlineLarge,
                        maxLines = 2,
                        overflow = TextOverflow.Ellipsis,
                        textAlign = TextAlign.Center,
                    )
                    Spacer(Modifier.height(4.dp))
                    if (t.line.isNotBlank()) Text(t.line, color = OnHero.copy(alpha = 0.8f), fontSize = 13.sp, maxLines = 2, textAlign = TextAlign.Center)
                    Spacer(Modifier.height(16.dp))
                    Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                        Button(
                            onClick = { t.onClick(context) },
                            colors = ButtonDefaults.buttonColors(containerColor = Color.White, contentColor = Color.Black),
                            shape = RoundedCornerShape(12.dp),
                        ) {
                            Icon(Icons.Filled.PlayArrow, null, modifier = Modifier.size(20.dp))
                            Spacer(Modifier.width(4.dp))
                            Text(t.playLabel, fontWeight = FontWeight.Bold)
                        }
                    }
                }
            }
        }
        Row(
            Modifier
                .align(Alignment.BottomCenter)
                .padding(bottom = 14.dp),
            horizontalArrangement = Arrangement.spacedBy(5.dp),
        ) {
            repeat(items.size) { i ->
                val active = pager.currentPage == i
                Box(
                    Modifier
                        .height(5.dp)
                        .width(if (active) 18.dp else 5.dp)
                        .clip(CircleShape)
                        .background(if (active) Accent else Color.White.copy(alpha = 0.35f)),
                )
            }
        }
    }
}

@Composable
fun FreePill() {
    Text(
        "FREE",
        color = OnAccent,
        fontSize = 10.sp,
        fontWeight = FontWeight.Black,
        letterSpacing = 1.sp,
        modifier = Modifier
            .clip(RoundedCornerShape(5.dp))
            .background(BrandBrush)
            .padding(horizontal = 6.dp, vertical = 2.dp),
    )
}

/** A landscape card with the frame, length or episode count, title and license. */
@Composable
fun FreeWideCard(t: FreeTitle, width: Dp? = null, onClick: () -> Unit) {
    Column(
        (if (width != null) Modifier.width(width) else Modifier.fillMaxWidth())
            .clip(RoundedCornerShape(12.dp))
            .clickable(onClick = onClick),
    ) {
        Box(
            Modifier
                .fillMaxWidth()
                .aspectRatio(16f / 9f)
                .clip(RoundedCornerShape(12.dp))
                .background(Surface2),
        ) {
            AsyncImage(t.image, t.title, contentScale = ContentScale.Crop, modifier = Modifier.fillMaxSize())
            Box(
                Modifier
                    .fillMaxSize()
                    .background(Brush.verticalGradient(0.6f to Color.Transparent, 1f to Color.Black.copy(alpha = 0.55f))),
            )
            val badge = if (t.isSeries) "${t.episodes.size} episodes" else t.minutes.takeIf { it > 0 }?.let { lengthLabel(it) }
            if (badge != null) Text(
                badge,
                color = Color.White,
                fontSize = 10.sp,
                fontWeight = FontWeight.SemiBold,
                modifier = Modifier
                    .align(Alignment.BottomEnd)
                    .padding(6.dp)
                    .clip(RoundedCornerShape(5.dp))
                    .background(Color.Black.copy(alpha = 0.7f))
                    .padding(horizontal = 5.dp, vertical = 1.dp),
            )
            if (t.subs.isNotEmpty()) {
                Text(
                    "CC",
                    color = Color.White,
                    fontSize = 10.sp,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier
                        .align(Alignment.TopEnd)
                        .padding(6.dp)
                        .clip(RoundedCornerShape(5.dp))
                        .background(Color.Black.copy(alpha = 0.6f))
                        .padding(horizontal = 5.dp, vertical = 1.dp),
                )
            }
        }
        Spacer(Modifier.height(7.dp))
        Text(t.title, color = TextMain, style = MaterialTheme.typography.titleSmall, maxLines = 1, overflow = TextOverflow.Ellipsis)
        Text(
            listOfNotNull(t.year.takeIf { it > 0 }?.toString(), t.genres.firstOrNull()).joinToString(" • "),
            color = TextDim,
            style = MaterialTheme.typography.labelSmall,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
        )
    }
}

@Composable
private fun ShortCard(t: FreeTitle, onClick: () -> Unit) {
    Box(
        Modifier
            .width(118.dp)
            .aspectRatio(9f / 15f)
            .clip(RoundedCornerShape(14.dp))
            .background(Surface2)
            .clickable(onClick = onClick),
    ) {
        AsyncImage(t.image, t.title, contentScale = ContentScale.Crop, modifier = Modifier.fillMaxSize())
        Box(
            Modifier
                .fillMaxSize()
                .background(Brush.verticalGradient(0.5f to Color.Transparent, 1f to Color.Black.copy(alpha = 0.75f))),
        )
        Icon(
            painterResource(R.drawable.ic_shorts),
            null,
            tint = Color.White,
            modifier = Modifier
                .align(Alignment.TopEnd)
                .padding(8.dp)
                .size(16.dp),
        )
        Text(
            t.title,
            color = Color.White,
            fontSize = 12.sp,
            fontWeight = FontWeight.SemiBold,
            maxLines = 2,
            overflow = TextOverflow.Ellipsis,
            modifier = Modifier
                .align(Alignment.BottomStart)
                .padding(8.dp),
        )
    }
}

/** "See all" for one kind of free title. */
@Composable
fun FreeListScreen(nav: Nav, kindName: String) {
    val kind = FreeKind.entries.firstOrNull { it.name == kindName } ?: FreeKind.Movie
    val list = FreeCatalog.of(kind)
    Column(
        Modifier
            .fillMaxSize()
            .background(Bg),
    ) {
        BackTopBar(kind.label, onBack = nav::back)
        Text(
            "${list.size} free title${if (list.size == 1) "" else "s"}",
            color = TextDim,
            style = MaterialTheme.typography.labelMedium,
            modifier = Modifier.padding(horizontal = 16.dp),
        )
        LazyVerticalGrid(
            columns = GridCells.Adaptive(160.dp),
            contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 12.dp, bottom = 28.dp + LocalNavBarSpace.current),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp),
            modifier = Modifier.fillMaxSize(),
        ) {
            items(list, key = { it.id }) { t ->
                FreeWideCard(t) { if (kind == FreeKind.Short && !t.isSeries) nav.shorts() else Playback.playFree(t) }
            }
        }
    }
}

/** Explore without a TMDB key: every free title, filtered by kind with chips. */
@Composable
fun FreeExplore() {
    val kinds = listOf<FreeKind?>(null, FreeKind.Movie, FreeKind.Series, FreeKind.Anime, FreeKind.Classic, FreeKind.Documentary)
    var picked by rememberSaveable { mutableIntStateOf(0) }
    val kind = kinds[picked]
    val list = (if (kind == null) FreeCatalog.visible else FreeCatalog.of(kind)).filter { FreeKind.Short !in it.kinds || it.isSeries }
    Column(
        Modifier
            .fillMaxSize()
            .background(Bg)
            .statusBarsPadding(),
    ) {
        Text(
            "Explore",
            style = MaterialTheme.typography.headlineMedium,
            color = TextMain,
            modifier = Modifier.padding(start = 16.dp, top = 12.dp, bottom = 8.dp),
        )
        LazyRow(
            contentPadding = PaddingValues(horizontal = 16.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            items(kinds.size) { i ->
                val on = i == picked
                Text(
                    kinds[i]?.label ?: "All",
                    color = if (on) Bg else TextDim,
                    fontWeight = if (on) FontWeight.SemiBold else FontWeight.Normal,
                    style = MaterialTheme.typography.labelLarge,
                    modifier = Modifier
                        .clip(RoundedCornerShape(50))
                        .then(if (on) Modifier.background(TextMain) else Modifier.background(Surface1))
                        .clickable { picked = i }
                        .padding(horizontal = 14.dp, vertical = 7.dp),
                )
            }
        }
        Text(
            "${list.size} free title${if (list.size == 1) "" else "s"}",
            color = TextDim,
            style = MaterialTheme.typography.labelMedium,
            modifier = Modifier.padding(start = 16.dp, top = 10.dp),
        )
        LazyVerticalGrid(
            columns = GridCells.Adaptive(160.dp),
            contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 10.dp, bottom = 28.dp + LocalNavBarSpace.current),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp),
            modifier = Modifier.fillMaxSize(),
        ) {
            items(list, key = { it.id }) { t -> FreeWideCard(t) { Playback.playFree(t) } }
        }
    }
}

/** "1 h 32 min" or "8 min". */
fun lengthLabel(minutes: Int): String =
    if (minutes >= 60) "${minutes / 60} h ${minutes % 60} min".replace(" 0 min", "") else "$minutes min"

/** Small brand helper used by headers. */
@Composable
fun BrandDot(modifier: Modifier = Modifier) {
    Box(
        modifier
            .size(8.dp)
            .clip(CircleShape)
            .background(Brush.linearGradient(listOf(Accent, Accent2))),
    )
}
