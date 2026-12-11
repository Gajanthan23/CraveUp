import { fireEvent, render, screen } from '@testing-library/react-native';
import { ErrorState } from '../ErrorState';

describe('ErrorState', () => {
  it('renders error details and invokes onRetry when Retry is pressed', async () => {
    const onRetry = jest.fn();

    await render(
      <ErrorState
        title="Unable to load recipes"
        message="Check your connection and try again."
        retryLabel="Retry"
        onRetry={onRetry}
      />,
    );

    expect(screen.getByText('Unable to load recipes')).toBeTruthy();
    expect(screen.getByText('Check your connection and try again.')).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: 'Retry' }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
