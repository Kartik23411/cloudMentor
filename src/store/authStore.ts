import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthState, AuthTokens, User, UserRole } from '../types/auth';
import { authService } from '../services/authService';

const TOKENS_KEY = 'auth_tokens';
const USER_KEY = 'auth_user';

const persistTokens = async (tokens: AuthTokens) => {
  await AsyncStorage.setItem(TOKENS_KEY, JSON.stringify(tokens));
};

const persistUser = async (user: User) => {
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
};

const clearPersisted = async () => {
  await AsyncStorage.multiRemove([TOKENS_KEY, USER_KEY]);
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  tokens: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  hydrate: async () => {
    try {
      const [tokensRaw, userRaw] = await AsyncStorage.multiGet([TOKENS_KEY, USER_KEY]);
      const tokens: AuthTokens | null = tokensRaw[1] ? JSON.parse(tokensRaw[1]) : null;
      const user: User | null = userRaw[1] ? JSON.parse(userRaw[1]) : null;

      if (tokens && user) {
        set({ tokens, user, isAuthenticated: true });
      }
    } catch {
      // Silent fail on hydration
    }
  },

  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const { user, tokens } = await authService.login(email, password);
      await Promise.all([persistTokens(tokens), persistUser(user)]);
      set({ user, tokens, isAuthenticated: true, isLoading: false });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Login failed. Please try again.';
      set({ error: message, isLoading: false });
    }
  },

  signup: async (name: string, email: string, password: string, role: UserRole) => {
    set({ isLoading: true, error: null });
    try {
      const { user, tokens } = await authService.signup(name, email, password, role);
      await Promise.all([persistTokens(tokens), persistUser(user)]);
      set({ user, tokens, isAuthenticated: true, isLoading: false });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Signup failed. Please try again.';
      set({ error: message, isLoading: false });
    }
  },

  logout: async () => {
    await clearPersisted();
    set({ user: null, tokens: null, isAuthenticated: false, error: null });
  },

  clearError: () => set({ error: null }),
}));
