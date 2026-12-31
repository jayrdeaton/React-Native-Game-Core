module.exports = require('@infinitetoken/jest-config/react-native')({
  // react-native has no real implementation under jsdom; see the mock's own comments.
  moduleNameMapper: { '^react-native$': '<rootDir>/src/__mocks__/react-native.ts' }
})
