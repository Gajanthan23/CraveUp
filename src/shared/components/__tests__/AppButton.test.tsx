import { fireEvent, render, screen } from '@testing-library/react-native';
import { AppButton } from '../AppButton';

describe('AppButton', () => {
  it('calls onPress when pressed', async () => {
    const onPress = jest.fn();

    await render(<AppButton label="Explore Recipes" onPress={onPress} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Explore Recipes' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('prevents interaction when disabled', async () => {
    const onPress = jest.fn();

    await render(<AppButton label="Sign In" onPress={onPress} disabled />);
    const button = screen.getByRole('button', { name: 'Sign In' });

    await fireEvent.press(button);

    expect(button.props.accessibilityState).toMatchObject({ disabled: true });
    expect(onPress).not.toHaveBeenCalled();
  });

  it('prevents interaction while loading', async () => {
    const onPress = jest.fn();

    await render(<AppButton label="Signing In" onPress={onPress} loading />);
    const button = screen.getByRole('button', { name: 'Signing In' });

    await fireEvent.press(button);

    expect(button.props.accessibilityState).toMatchObject({ disabled: true, busy: true });
    expect(onPress).not.toHaveBeenCalled();
  });
});
