import { NativeStackScreenProps } from '@react-navigation/native-stack';

// Auth Stack
export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
};

// Student Stack
export type StudentStackParamList = {
  StudentHome: undefined;
};

// Mentor Stack
export type MentorStackParamList = {
  MentorHome: undefined;
};

// Screen prop helpers
export type AuthScreenProps<T extends keyof AuthStackParamList> = NativeStackScreenProps<
  AuthStackParamList,
  T
>;

export type StudentScreenProps<T extends keyof StudentStackParamList> = NativeStackScreenProps<
  StudentStackParamList,
  T
>;

export type MentorScreenProps<T extends keyof MentorStackParamList> = NativeStackScreenProps<
  MentorStackParamList,
  T
>;
