package com.rakib.reelix.ui

import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AccountCircle
import androidx.compose.material.icons.filled.Home
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.ui.graphics.painter.Painter
import androidx.compose.ui.graphics.vector.rememberVectorPainter
import androidx.compose.ui.res.painterResource
import androidx.compose.material3.Icon
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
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

private enum class TabIcon { Home, Shorts, Explore, Library, Me }

private data class Tab(val route: String, val label: String, val icon: TabIcon)

private val tabs = listOf(
    Tab(Routes.HOME, "Home", TabIcon.Home),
    Tab(Routes.SHORTS, "Shorts", TabIcon.Shorts),
    Tab(Routes.EXPLORE, "Explore", TabIcon.Explore),
    Tab(Routes.DOWNLOADS, "Library", TabIcon.Library),
    Tab(Routes.ME, "Me", TabIcon.Me),
)

@Composable
private fun tabPainter(icon: TabIcon): Painter = when (icon) {
    TabIcon.Home -> rememberVectorPainter(Icons.Filled.Home)
    TabIcon.Shorts -> painterResource(R.drawable.ic_shorts)
    TabIcon.Explore -> painterResource(R.drawable.ic_explore)
    TabIcon.Library -> painterResource(R.drawable.ic_library)
    TabIcon.Me -> rememberVectorPainter(Icons.Filled.AccountCircle)
}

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
                NavigationBar(containerColor = Surface1, tonalElevation = 0.dp) {
                    shownTabs.forEach { tab ->
                        NavigationBarItem(
                            selected = route == tab.route,
                            onClick = { nav.tab(tab.route) },
                            icon = { Icon(tabPainter(tab.icon), tab.label) },
                            label = { Text(tab.label, maxLines = 1) },
                            colors = NavigationBarItemDefaults.colors(
                                selectedIconColor = Accent,
                                selectedTextColor = Accent,
                                indicatorColor = Accent.copy(alpha = 0.14f),
                                unselectedIconColor = TextDim,
                                unselectedTextColor = TextDim,
                            ),
                        )
                    }
                }
            }
        },
    ) { padding ->
        NavHost(
            navController = controller,
            startDestination = Routes.HOME,
            modifier = Modifier.padding(padding),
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
