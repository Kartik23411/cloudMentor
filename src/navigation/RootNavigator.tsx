import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useAuthStore } from '../store/authStore';
import AuthNavigator from './AuthNavigator';
import StudentNavigator from './StudentNavigator';
import MentorNavigator from './MentorNavigator';

export default function RootNavigator() {
  const { isAuthenticated, user, hydrate } = useAuthStore();
  const [isHydrating, setIsHydrating] = React.useState(true);

  useEffect(() => {
    hydrate().finally(() => setIsHydrating(false));
  }, [hydrate]);

  if (isHydrating) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#6C63FF" />
      </View>
    );
  }

  if (!isAuthenticated) {
    return <AuthNavigator />;
  }

  if (user?.role === 'mentor') {
    return <MentorNavigator />;
  }

  return <StudentNavigator />;
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
  },
});
