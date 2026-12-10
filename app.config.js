export default ({ config }) => ({
  ...config,
  name: "TourIn-Panama",
  slug: "TourIn-Panama",
  version: "1.0.0",
  orientation: "portrait",
  scheme: "tourinpanama",
  userInterfaceStyle: "automatic",
  newArchEnabled: true,
  ios: {
    config: {
      googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY
    },
    infoPlist: {
      NSLocationWhenInUseUsageDescription: "Necesitamos tu ubicación para mostrar tu posición en el mapa."
    },
    supportsTablet: true,
  },
  android: {
    config: {
      googleMaps: {
        apiKey: process.env.GOOGLE_MAPS_API_KEY
      }
    },
    permissions: [
      "ACCESS_FINE_LOCATION",
      "ACCESS_COARSE_LOCATION",
      "ACCESS_BACKGROUND_LOCATION"
    ],
    adaptiveIcon: {
      backgroundColor: "#ffffff"
    },
    edgeToEdgeEnabled: true,
    package: "com.anonymous.TourInPanama",
  },
  web: {
    bundler: "metro",
    output: "static",
    favicon: "./assets/images/favicon.png",
  },
  plugins: [
    [
      "expo-sensors",
      {
        motionPermission: "Allow $(PRODUCT_NAME) to access your device motion"
      }
    ],
    [
      "expo-location",
      {
        locationAlwaysAndWhenInUsePermission: "Permitir que TourIn-Panama utilice su ubicación."
      }
    ],
    [
      "react-native-permissions",
      {
        iosPermissions: ["Camera", "Microphone"]
      }
    ],
    "expo-router",
    [
      "expo-splash-screen",
      {
        image: "./assets/logo_Tour.jpg",
        imageWidth: 200,
        resizeMode: "contain",
        backgroundColor: "#ffffff"
      }
    ],
    [
      "@rnmapbox/maps",
      {
        RNMapboxMapsDownloadToken: process.env.RNMAPBOX_MAPS_DOWNLOAD_TOKEN
      }
    ]
  ],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL,
    supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
    router: {},
    eas: {
      projectId: "2fef32aa-0014-4541-8376-8336f1be84be",
    },
  },
  owner: "electricforce",
});