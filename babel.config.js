module.exports = (api) => {
  api.cache(true)
  const isDev = process.env.NODE_ENV === 'development'
  return {
    presets: [['babel-preset-expo', { jsxRuntime: 'automatic' }]],
    plugins: [
      // Only for release builds: in development extraction is off anyway, and loading
      // the plugin makes Metro exit silently while bundling for Android.
      isDev
        ? null
        : [
            '@tamagui/babel-plugin',
            {
              components: ['tamagui'],
              config: './tamagui.config.ts',
              logTimings: true,
            },
          ],

      // NOTE: this is only necessary if you are using reanimated for animations
      'react-native-reanimated/plugin',
    ].filter(Boolean),
  }
}
