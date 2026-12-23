plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.traco.iconpack"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.gau.go.launcherex.theme.traco.vidrofosco"
        minSdk = 24
        targetSdk = 34
        versionCode = 6
        versionName = "2.1.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
}
