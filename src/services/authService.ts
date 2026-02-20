// ─────────────────────────────────────────────────────────────────────────────
// MOCK AUTH SERVICE
// Simulates a real JWT backend locally using AsyncStorage as a "database".
// To swap in a real backend, replace this file's implementations with real
// API calls using the `api` instance from './api'.
// ─────────────────────────────────────────────────────────────────────────────

import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthTokens, User, UserRole } from '../types/auth';

const MOCK_USERS_KEY = 'mock_users_db';

interface StoredUser extends User {
  password: string;
}

// Simulates the JWT tokens a real server would issue
const generateMockTokens = (userId: string): AuthTokens => ({
  accessToken: `mock.access.${userId}.${Date.now()}`,
  refreshToken: `mock.refresh.${userId}.${Date.now()}`,
});

const getMockUsers = async (): Promise<StoredUser[]> => {
  const raw = await AsyncStorage.getItem(MOCK_USERS_KEY);
  return raw ? JSON.parse(raw) : [];
};

const saveMockUsers = async (users: StoredUser[]): Promise<void> => {
  await AsyncStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));
};

// Simulate network latency
const delay = (ms = 600) => new Promise((resolve) => setTimeout(resolve, ms));

export interface LoginResponse {
  user: User;
  tokens: AuthTokens;
}

export interface SignupResponse {
  user: User;
  tokens: AuthTokens;
}

export const authService = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    await delay();
    const users = await getMockUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
    );
    if (!found) {
      throw new Error('Invalid email or password.');
    }
    const { password: _pw, ...user } = found;
    return { user, tokens: generateMockTokens(user.id) };
  },

  signup: async (
    name: string,
    email: string,
    password: string,
    role: UserRole,
  ): Promise<SignupResponse> => {
    await delay();
    const users = await getMockUsers();
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      throw new Error('An account with this email already exists.');
    }
    const newUser: StoredUser = {
      id: `user_${Date.now()}`,
      name,
      email,
      role,
      password,
    };
    await saveMockUsers([...users, newUser]);
    const { password: _pw, ...user } = newUser;
    return { user, tokens: generateMockTokens(user.id) };
  },
};
