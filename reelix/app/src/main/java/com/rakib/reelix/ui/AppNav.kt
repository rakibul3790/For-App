package com.rakib.reelix.ui

import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AccountCircle
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.Icon
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.unit.dp
import androidx.navigation.NavHostController
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import androidx.navigation.NavGraph.Companion.findStartDestination
import com.rakib.reelix.data.Feed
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
    fun details(type: String, id: Int) = "details/$type/$id"
}

private data class Tab(val route: String, val label: String, val icon: ImageVector)

private val tabs = listOf(
    Tab(Routes.HOME, "Home", Icons.Filled.Home),
    Tab(Routes.EXPLORE, "Explore", Icons.Filled.Search),
    Tab(Routes.DOWNLOADS, "Downloads", Icons.Filled.PlayArrow),
    Tab(Routes.ME, "Me", Icons.Filled.AccountCircle),
)

/** What every screen can ask the app to open. */
class Nav(private val nav: NavHostController) {
    fun details(type: String, id: Int) = nav.navigate(Routes.details(type, id))
    fun feed(feed: Feed) = nav.navigate(feed.route())
    fun search() = nav.navigate(Routes.SEARCH)
    fun settings() = nav.navigate(Routes.SETTINGS)
    fun watchlist() = nav.navigate(Routes.WATCHLIST)
    fun history() = nav.navigate(Routes.HISTORY)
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
    val showBar = tabs.any { it.route == route }

    Scaffold(
        containerColor = Bg,
        contentWindowInsets = WindowInsets(0, 0, 0, 0),
        bottomBar = {
            if (showBar) {
                NavigationBar(containerColor = Surface1, tonalElevation = 0.dp) {
                    tabs.forEach { tab ->
                        NavigationBarItem(
                            selected = route == tab.route,
                            onClick = { nav.tab(tab.route) },
                            icon = { Icon(tab.icon, tab.label) },
                            label = { Text(tab.label) },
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
            composable(Routes.DOWNLOADS) { DownloadsScreen() }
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
