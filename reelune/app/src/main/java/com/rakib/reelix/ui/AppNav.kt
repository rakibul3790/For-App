package com.rakib.reelix.ui

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.remember
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.compositionLocalOf
import androidx.compose.ui.Alignment
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp
import com.rakib.reelix.ui.theme.AccentInk
import com.rakib.reelix.ui.theme.AccentSoft
import com.rakib.reelix.ui.theme.AppLook
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.expandHorizontally
import androidx.compose.animation.shrinkHorizontally
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import com.rakib.reelix.ui.theme.Line
import com.rakib.reelix.ui.theme.TextMain
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.padding
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.ui.res.painterResource
import androidx.compose.material3.Icon
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.navigation.NavHostController
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import androidx.navigation.NavGraph.Companion.findStartDestination
import com.rakib.reelix.R
import com.rakib.reelix.SL
import com.rakib.reelix.data.KidsMode
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.rakib.reelix.data.Feed
import com.rakib.reelix.data.FreeKind
import com.rakib.reelix.player.Playback
import com.rakib.reelix.ui.free.FreeListScreen
import com.rakib.reelix.ui.library.PhoneVideosScreen
import com.rakib.reelix.ui.shorts.ShortsScreen
import com.rakib.reelix.ui.watch.WatchScreen
import com.rakib.reelix.ui.details.DetailsScreen
import com.rakib.reelix.ui.downloads.DownloadsScreen
import com.rakib.reelix.ui.explore.ExploreScreen
import com.rakib.reelix.ui.home.HomeScreen
import com.rakib.reelix.ui.list.FeedListScreen
import com.rakib.reelix.ui.list.HistoryScreen
import com.rakib.reelix.ui.list.WatchlistScreen
import com.rakib.reelix.ui.me.MeScreen
import com.rakib.reelix.ui.search.SearchScreen
import com.rakib.reelix.ui.settings.SettingsScreen
import com.rakib.reelix.ui.theme.Accent
import com.rakib.reelix.ui.theme.Bg
import com.rakib.reelix.ui.theme.Surface1
import com.rakib.reelix.ui.theme.TextDim

object Routes {
    const val HOME = "home"
    const val EXPLORE = "explore"
    const val DOWNLOADS = "downloads"
    const val ME = "me"
    const val SEARCH = "search"
    const val SETTINGS = "settings"
    const val WATCHLIST = "watchlist"
    const val HISTORY = "history"
    const val SHORTS = "shorts"
    const val WATCH = "watch"
    const val PHONE_VIDEOS = "phone_videos"
    fun freeList(kind: FreeKind) = "free/${kind.name}"
    fun details(type: String, id: Int) = "details/$type/$id"
}

/** A bottom tab: its outline icon, and the filled icon shown when it is open. */
private data class Tab(val route: String, val label: String, val icon: Int, val iconOn: Int)

private val tabs = listOf(
    Tab(Routes.HOME, "Home", R.drawable.nav_home, R.drawable.nav_home_fill),
    Tab(Routes.SHORTS, "Shorts", R.drawable.nav_shorts, R.drawable.nav_shorts_fill),
    Tab(Routes.EXPLORE, "Explore", R.drawable.nav_explore, R.drawable.nav_explore_fill),
    Tab(Routes.DOWNLOADS, "Library", R.drawable.nav_library, R.drawable.nav_library_fill),
    Tab(Routes.ME, "Me", R.drawable.nav_me, R.drawable.nav_me_fill),
)

/**
 * A floating, fully rounded tab bar. Closed tabs show only an outline icon; the open tab
 * grows into a soft pill with a filled icon and its name, sliding smoothly between tabs.
 */
@Composable
private fun BottomBar(tabs: List<Tab>, route: String?, onPick: (Tab) -> Unit) {
    val light = AppLook.palette.light
    Box(
        Modifier
            .fillMaxWidth()
            // Soft fade behind the floating bar: the page shows through and fades into the
            // background color, getting stronger toward the bottom edge of the screen.
            .background(
                Brush.verticalGradient(
                    0f to Bg.copy(alpha = 0f),
                    0.35f to Bg.copy(alpha = if (light) 0.55f else 0.6f),
                    0.7f to Bg.copy(alpha = 0.9f),
                    1f to Bg,
                ),
            )
            .navigationBarsPadding()
            .padding(start = 16.dp, end = 16.dp, top = 28.dp, bottom = 12.dp),
    ) {
        Row(
            Modifier
                .fillMaxWidth()
                .shadow(
                    if (light) 14.dp else 10.dp,
                    RoundedCornerShape(50),
                    ambientColor = Color.Black.copy(alpha = if (light) 0.18f else 0.6f),
                    spotColor = Color.Black.copy(alpha = if (light) 0.22f else 0.6f),
                )
                .clip(RoundedCornerShape(50))
                .background(Surface1)
                .border(1.dp, Line.copy(alpha = if (light) 0.6f else 1f), RoundedCornerShape(50))
                .height(64.dp)
                .padding(horizontal = 8.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            tabs.forEach { tab ->
                val on = route == tab.route
                val grow by animateFloatAsState(
                    if (on) 2.1f else 1f,
                    spring(dampingRatio = 0.8f, stiffness = 420f),
                    label = "grow",
                )
                val fill by animateColorAsState(if (on) AccentSoft else Color.Transparent, tween(220), label = "fill")
                val tint by animateColorAsState(if (on) AccentInk else TextDim, tween(220), label = "tint")
                Box(
                    Modifier
                        .weight(grow)
                        .fillMaxHeight()
                        .clickable(
                            interactionSource = remember { MutableInteractionSource() },
                            indication = null,
                        ) { onPick(tab) },
                    contentAlignment = Alignment.Center,
                ) {
                    Row(
                        Modifier
                            .height(44.dp)
                            .clip(RoundedCornerShape(50))
                            .background(fill)
                            .padding(horizontal = if (on) 16.dp else 10.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Icon(
                            painterResource(if (on) tab.iconOn else tab.icon),
                            tab.label,
                            tint = tint,
                            modifier = Modifier.size(22.dp),
                        )
                        AnimatedVisibility(
                            visible = on,
                            enter = fadeIn(tween(220, delayMillis = 60)) + expandHorizontally(tween(260)),
                            exit = fadeOut(tween(120)) + shrinkHorizontally(tween(200)),
                        ) {
                            Text(
                                tab.label,
                                color = tint,
                                fontSize = 13.sp,
                                fontWeight = FontWeight.SemiBold,
                                maxLines = 1,
                                softWrap = false,
                                modifier = Modifier.padding(start = 8.dp),
                            )
                        }
                    }
                }
            }
        }
    }
}

/** Height of the floating tab bar, so scrolling pages can leave room under it. */
val LocalNavBarSpace = compositionLocalOf { 0.dp }

/** What every screen can ask the app to open. */
class Nav(private val nav: NavHostController) {
    fun details(type: String, id: Int) = nav.navigate(Routes.details(type, id))
    fun feed(feed: Feed) = nav.navigate(feed.route())
    fun search() = nav.navigate(Routes.SEARCH)
    fun settings() = nav.navigate(Routes.SETTINGS)
    fun watchlist() = nav.navigate(Routes.WATCHLIST)
    fun history() = nav.navigate(Routes.HISTORY)
    fun shorts() = tab(Routes.SHORTS)
    fun phoneVideos() = nav.navigate(Routes.PHONE_VIDEOS)
    fun freeList(kind: FreeKind) = nav.navigate(Routes.freeList(kind))
    fun watch() {
        if (nav.currentDestination?.route == Routes.WATCH) return // the watch page loads the new video itself
        nav.navigate(Routes.WATCH) {
            popUpTo(Routes.WATCH) { inclusive = true }
            launchSingleTop = true
        }
    }
    fun tab(route: String) = nav.navigate(route) {
        popUpTo(nav.graph.findStartDestination().id) { saveState = true }
        launchSingleTop = true
        restoreState = true
    }
    fun back() {
        nav.popBackStack()
    }
}

@Composable
fun AppNav() {
    val controller = rememberNavController()
    val nav = Nav(controller)
    val entry by controller.currentBackStackEntryAsState()
    val route = entry?.destination?.route
    val profile by SL.prefs.activeProfile.collectAsStateWithLifecycle(null)
    LaunchedEffect(profile?.kids) { KidsMode.on = profile?.kids == true }
    val kids = KidsMode.on
    // Kids profiles get no TMDB browsing tab.
    val shownTabs = if (kids) tabs.filter { it.route != Routes.EXPLORE } else tabs
    LaunchedEffect(kids, route) { if (kids && route == Routes.EXPLORE) nav.tab(Routes.HOME) }
    val showBar = shownTabs.any { it.route == route }

    // Every "play this" in the app lands here and opens the watch page.
    LaunchedEffect(Unit) {
        Playback.pending?.let { request ->
            Playback.pending = null
            Playback.current = request
            nav.watch()
        }
        Playback.requests.collect { request ->
            Playback.current = request
            nav.watch()
        }
    }

    Scaffold(
        containerColor = Bg,
        contentWindowInsets = WindowInsets(0, 0, 0, 0),
        bottomBar = {
            if (showBar) {
                BottomBar(shownTabs, route) { nav.tab(it.route) }
            }
        },
    ) { padding ->
        // Pages scroll under the floating bar (it fades over them). Shorts keeps its own space.
        val barSpace = padding.calculateBottomPadding()
        CompositionLocalProvider(LocalNavBarSpace provides if (route == Routes.SHORTS) 0.dp else barSpace) {
        NavHost(
            navController = controller,
            startDestination = Routes.HOME,
            modifier = if (route == Routes.SHORTS) Modifier.padding(padding) else Modifier,
            enterTransition = { fadeIn() },
            exitTransition = { fadeOut() },
        ) {
            composable(Routes.HOME) { HomeScreen(nav) }
            composable(Routes.EXPLORE) { ExploreScreen(nav) }
            composable(Routes.DOWNLOADS) { DownloadsScreen(nav) }
            composable(Routes.SHORTS) { ShortsScreen() }
            composable(Routes.WATCH) { WatchScreen(nav) }
            composable(Routes.PHONE_VIDEOS) { PhoneVideosScreen(nav) }
            composable(
                "free/{kind}",
                arguments = listOf(navArgument("kind") { type = NavType.StringType }),
            ) { e -> FreeListScreen(nav, e.arguments?.getString("kind").orEmpty()) }
            composable(Routes.ME) { MeScreen(nav) }
            composable(Routes.SEARCH) { SearchScreen(nav) }
            composable(Routes.SETTINGS) { SettingsScreen(nav) }
            composable(Routes.WATCHLIST) { WatchlistScreen(nav) }
            composable(Routes.HISTORY) { HistoryScreen(nav) }
            composable(
                "details/{type}/{id}",
                arguments = listOf(
                    navArgument("type") { type = NavType.StringType },
                    navArgument("id") { type = NavType.IntType },
                ),
            ) { e ->
                val args = e.arguments
                DetailsScreen(nav, args?.getString("type") ?: "movie", args?.getInt("id") ?: 0)
            }
            composable(
                "list?title={title}&path={path}&type={type}&params={params}",
                arguments = listOf(
                    navArgument("title") { type = NavType.StringType; defaultValue = "" },
                    navArgument("path") { type = NavType.StringType; defaultValue = "" },
                    navArgument("type") { type = NavType.StringType; defaultValue = "movie" },
                    navArgument("params") { type = NavType.StringType; defaultValue = "" },
                ),
            ) { e ->
                val a = e.arguments
                val feed = Feed(
                    title = a?.getString("title").orEmpty(),
                    path = a?.getString("path").orEmpty(),
                    type = a?.getString("type") ?: "movie",
                    params = Feed.decodeParams(a?.getString("params")),
                )
                FeedListScreen(nav, feed)
            }
        }
        }
    }
}
