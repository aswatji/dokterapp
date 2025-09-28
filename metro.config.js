const { getDefaultConfig } = require("expo/metro-config");

module.exports = (() => {
  const config = getDefaultConfig(__dirname);

  // Add alias for '@' pointing to the project root
  config.resolver.alias = {
    ...config.resolver.alias,
    "@": __dirname,
  };

  // Firebase compatibility fixes for Expo SDK 53
  config.resolver.sourceExts.push("cjs");
  config.resolver.unstable_enablePackageExports = false;

  return config;
})();
