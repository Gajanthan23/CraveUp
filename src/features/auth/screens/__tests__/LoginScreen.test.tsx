import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import type { AuthScreenProps } from '../../../../navigation/types';
import { mealApi } from '../../../../shared/api/mealApi';
import { themeReducer } from '../../../../shared/theme/themeSlice';
import { favouritesReducer } from '../../../favourites/store/favouritesSlice';
import { loginAndPersistSession } from '../../services/sessionManager';
import { authReducer } from '../../store/authSlice';
import { LoginScreen } from '../LoginScreen';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
}));

jest.mock('../../services/sessionManager', () => ({
  loginAndPersistSession: jest.fn(),
}));

const mockedLoginAndPersistSession = jest.mocked(loginAndPersistSession);

const initialSafeAreaMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 44, left: 0, right: 0, bottom: 34 },
};

function createTestStore() {
  return configureStore({
    reducer: {
      auth: authReducer,
      favourites: favouritesReducer,
      theme: themeReducer,
      [mealApi.reducerPath]: mealApi.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(mealApi.middleware),
  });
}

function renderLoginScreen(options?: {
  notice?: 'registration_simulated' | 'session_expired';
  setParams?: jest.Mock;
}) {
  const store = createTestStore();
  const setParams = options?.setParams ?? jest.fn();
  const navigation = {
    navigate: jest.fn(),
    setParams,
  } as unknown as AuthScreenProps<'Login'>['navigation'];

  const route = {
    key: 'Login-test',
    name: 'Login',
    params: options?.notice ? { notice: options.notice } : undefined,
  } as AuthScreenProps<'Login'>['route'];

  return {
    store,
    setParams,
    renderPromise: render(
      <SafeAreaProvider initialMetrics={initialSafeAreaMetrics}>
        <Provider store={store}>
          <LoginScreen navigation={navigation} route={route} />
        </Provider>
      </SafeAreaProvider>,
    ),
  };
}

describe('LoginScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders a clean login screen without demo credentials helper card and validates empty inputs', async () => {
    const { renderPromise } = renderLoginScreen();
    await renderPromise;

    expect(screen.queryByText(/Demo Account/i)).toBeNull();
    expect(screen.queryByText(/Gajanthan@123/)).toBeNull();
    expect(screen.getByTestId('login-scroll-view').props.automaticallyAdjustKeyboardInsets).toBe(
      true,
    );

    await fireEvent.press(screen.getByTestId('login-submit-button'));

    await waitFor(() => {
      expect(screen.getByText('Username is required.')).toBeTruthy();
      expect(screen.getByText('Password is required.')).toBeTruthy();
    });
    expect(mockedLoginAndPersistSession).not.toHaveBeenCalled();
  });

  it('clears stale registration route notice on submit and authenticates into sanitized Redux state', async () => {
    mockedLoginAndPersistSession.mockResolvedValueOnce({
      id: 1,
      username: 'emilys',
      firstName: 'Emily',
      lastName: 'Johnson',
      email: 'emily.johnson@x.dummyjson.com',
    });

    const { store, setParams, renderPromise } = renderLoginScreen({
      notice: 'registration_simulated',
    });
    await renderPromise;

    expect(screen.getByTestId('login-notice-banner')).toBeTruthy();

    await fireEvent.changeText(screen.getByTestId('login-username-input'), 'gajanthan');
    await fireEvent.changeText(screen.getByTestId('login-password-input'), 'Gajanthan@123');
    await fireEvent.press(screen.getByTestId('login-submit-button'));

    await waitFor(() => {
      expect(store.getState().auth.status).toBe('authenticated');
    });

    expect(setParams).toHaveBeenCalledWith({ notice: undefined });
    expect(mockedLoginAndPersistSession).toHaveBeenCalledWith({
      username: 'gajanthan',
      password: 'Gajanthan@123',
    });
    expect(store.getState().auth.user?.username).toBe('emilys');
    expect('accessToken' in (store.getState().auth.user ?? {})).toBe(false);
    expect('password' in (store.getState().auth.user ?? {})).toBe(false);
  });
});
