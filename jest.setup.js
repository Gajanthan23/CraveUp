jest.mock('@expo/vector-icons/Feather', () => {
  const React = require('react');
  const { Text } = require('react-native');

  function MockFeather({ name, ...props }) {
    return React.createElement(Text, props, name);
  }

  return {
    __esModule: true,
    default: MockFeather,
  };
});
