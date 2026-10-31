// Bổ sung vào app.json những giá trị không được lưu trong kho mã.
// GOOGLE_MAPS_ANDROID_API_KEY được đặt trong biến môi trường của EAS khi build.
module.exports = ({ config }) => ({
  ...config,
  extra: {
    ...config.extra,
    mapsEnabled: !!process.env.GOOGLE_MAPS_ANDROID_API_KEY,
  },
  plugins: [
    ...config.plugins,
    ["react-native-maps", { androidGoogleMapsApiKey: process.env.GOOGLE_MAPS_ANDROID_API_KEY }],
  ],
});
