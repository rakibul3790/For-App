plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}

android {
    namespace = "com.rakib.ledgerly"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.rakib.ledgerly"
        minSdk = 26
        targetSdk = 35
        versionCode = (System.getenv("GITHUB_RUN_NUMBER") ?: "1").toInt()
        versionName = "3.0.${System.getenv("GITHUB_RUN_NUMBER") ?: "0"}"
    }

    signingConfigs {
        create("release") {
            storeFile = file("release.jks")
            storePassword = "ledgerly123"
            keyAlias = "ledgerly"
            keyPassword = "ledgerly123"
        }
    }

    buildTypes {
        release {
            // Shrinking keeps the APK small (the extended icon set is large otherwise).
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"))
            signingConfig = signingConfigs.getByName("release")
        }
        debug {
            signingConfig = signingConfigs.getByName("release")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }

    buildFeatures {
        compose = true
        buildConfig = true
    }

    // Five colour versions of the same app, installable side by side.
    // Emerald keeps the original app id, so it updates the installed Ledgerly and keeps its data.
    flavorDimensions += "palette"
    productFlavors {
        create("emerald") {
            dimension = "palette"
            resValue("string", "app_name", "Ledgerly")
            buildConfigField("String", "PALETTE", "\"emerald\"")
        }
        create("indigo") {
            dimension = "palette"
            applicationIdSuffix = ".indigo"
            resValue("string", "app_name", "Ledgerly Indigo")
            buildConfigField("String", "PALETTE", "\"indigo\"")
        }
        create("gold") {
            dimension = "palette"
            applicationIdSuffix = ".gold"
            resValue("string", "app_name", "Ledgerly Gold")
            buildConfigField("String", "PALETTE", "\"gold\"")
        }
        create("coral") {
            dimension = "palette"
            applicationIdSuffix = ".coral"
            resValue("string", "app_name", "Ledgerly Coral")
            buildConfigField("String", "PALETTE", "\"coral\"")
        }
        create("plum") {
            dimension = "palette"
            applicationIdSuffix = ".plum"
            resValue("string", "app_name", "Ledgerly Plum")
            buildConfigField("String", "PALETTE", "\"plum\"")
        }
    }

    lint {
        checkReleaseBuilds = false
        abortOnError = false
    }
}

dependencies {
    implementation(platform("androidx.compose:compose-bom:2024.12.01"))
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.foundation:foundation")
    implementation("androidx.compose.material3:material3")
    implementation("androidx.compose.material:material-icons-extended")
    implementation("androidx.activity:activity-compose:1.9.3")
    implementation("androidx.lifecycle:lifecycle-runtime-compose:2.8.7")
    implementation("androidx.core:core-ktx:1.15.0")
    implementation("androidx.fragment:fragment-ktx:1.8.5")
    implementation("androidx.biometric:biometric:1.1.0")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.9.0")
}
