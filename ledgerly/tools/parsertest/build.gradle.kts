plugins { kotlin("jvm") version "2.0.21"; application }
repositories { mavenCentral() }
application { mainClass.set("com.rakib.ledgerly.TestKt") }
kotlin { jvmToolchain(17) }
