module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'babel-plugin-module-resolver',
      {
        alias: {
          '@constants': './src/constants',
          '@routes': './src/routes',
          '@screens': './src/screens',
          '@components': './src/components',
          '@hooks': './src/hooks',
          '@services': './src/services',
          '@utils': './src/utils',
          '@store': './src/store',
        },
      },
    ],
    'react-native-worklets/plugin',
  ],
};
