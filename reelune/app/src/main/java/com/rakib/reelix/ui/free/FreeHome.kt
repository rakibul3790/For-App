package com.rakib.reelix.ui.free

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
import com.rakib.reelix.player.Playback
import com.rakib.reelix.ui.Nav
import com.rakib.reelix.ui.common.BackTopBar
import com.rakib.reelix.ui.common.SectionHeader
import com.rakib.reelix.ui.theme.Accent
import com.rakib.reelix.ui.theme.Accent2
import com.rakib.reelix.ui.theme.Bg
import com.rakib.reelix.ui.theme.BrandBrush
import com.rakib.reelix.ui.theme.Gold
import com.rakib.reelix.ui.theme.OnHero
import com.rakib.reelix.ui.theme.Surface1
import com.rakib.reelix.ui.theme.Surface2
import com.rakib.reelix.ui.theme.TextDim
import com.rakib.reelix.ui.theme.TextMain
import kotlinx.coroutines.delay

/** The banner at the top of the Free tab. */
fun LazyListScope.freeHeroItem() {
    item(key = "free-hero") { FreeHero(FreeCatalog.featured) }
}

/** The rows of the Free tab: free, openly licensed films that stream from Wikimedia Commons. */
fun LazyListScope.freeRowItems(nav: Nav) {
    item(key = "free-shorts") {
        val shorts = FreeCatalog.of(FreeKind.Short)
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

    listOf(FreeKind.Anime, FreeKind.Series, FreeKind.Movie).forEach { kind ->
        item(key = "free-${kind.name}") {
            val list = FreeCatalog.of(kind)
            if (list.isNotEmpty()) Column {
                SectionHeader(kind.label, onSeeAll = { nav.freeList(kind) })
                LazyRow(
                    contentPadding = PaddingValues(horizontal = 16.dp),
                    horizontalArrangement = Arrangement.spacedBy(12.dp),
                ) {
                    items(list, key = { it.id }) { t -> FreeWideCard(t, width = 236.dp) { Playback.playFree(t) } }
                }
            }
        }
    }

    item(key = "free-note") {
        Row(
            Modifier
                .padding(start = 16.dp, end = 16.dp, top = 26.dp)
                .fillMaxWidth()
                .clip(RoundedCornerShape(14.dp))
                .background(Surface1)
                .padding(14.dp),
        ) {
            Box(
                Modifier
                    .size(8.dp)
                    .padding(top = 2.dp)
                    .clip(CircleShape)
                    .background(Gold),
            )
            Spacer(Modifier.width(10.dp))
            Text(
                "Every video here is free to watch and share under its creator's license, shown on each title. " +
                    "Videos stream from Wikimedia Commons, so they need internet.",
                color = TextDim,
                style = MaterialTheme.typography.bodySmall,
            )
        }
    }
}

@OptIn(ExperimentalFoundationApi::class)
@Composable
private fun FreeHero(items: List<FreeTitle>) {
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
                    .clickable { Playback.playFree(t) },
            ) {
                AsyncImage(t.wideImage, t.title, contentScale = ContentScale.Crop, modifier = Modifier.fillMaxSize())
                Box(
                    Modifier
                        .fillMaxSize()
                        .background(
                            Brush.verticalGradient(
                                0f to Bg.copy(alpha = 0.6f),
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
                        FreePill()
                        Text(t.meta, color = OnHero.copy(alpha = 0.85f), fontSize = 13.sp)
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
                    Text(t.genres.take(3).joinToString("  •  "), color = OnHero.copy(alpha = 0.8f), fontSize = 13.sp)
                    Spacer(Modifier.height(16.dp))
                    Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                        Button(
                            onClick = { Playback.playFree(t) },
                            colors = ButtonDefaults.buttonColors(containerColor = Color.White, contentColor = Color.Black),
                            shape = RoundedCornerShape(12.dp),
                        ) {
                            Icon(Icons.Filled.PlayArrow, null, modifier = Modifier.size(20.dp))
                            Spacer(Modifier.width(4.dp))
                            Text(if (t.isSeries) "Play episode 1" else "Play", fontWeight = FontWeight.Bold)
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
        color = Color.White,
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
            Text(
                if (t.isSeries) "${t.episodes.size} episodes" else "${t.minutes} min",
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
            "${t.genres.firstOrNull() ?: "Film"} • ${t.license}",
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
            contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 12.dp, bottom = 28.dp),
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
