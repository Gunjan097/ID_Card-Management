import { Alert, StyleSheet, Text, View } from "react-native";
import { API_URL } from "../../config/env";
import { Button } from "../../components/Button";
import { Card } from "../../components/Card";
import { Screen } from "../../components/Screen";
import { SectionHeader } from "../../components/SectionHeader";
import { colors, spacing } from "../../constants/theme";
import { useAuth } from "../../context/AuthContext";

export const SettingsScreen = () => {
  const { user, signOut } = useAuth();

  const handleLogout = () => {
    Alert.alert("Logout", "Sign out from this device?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: signOut },
    ]);
  };

  return (
    <Screen>
      <SectionHeader
        eyebrow="Device"
        title="Settings"
        subtitle="Session status and backend connection details for this mobile client."
      />

      <Card style={styles.card}>
        <Text style={styles.label}>Logged in as</Text>
        <Text style={styles.value}>{user?.name || user?.email}</Text>
        <Text style={styles.meta}>{user?.email}</Text>
      </Card>

      <Card style={styles.card}>
        <Text style={styles.label}>API endpoint</Text>
        <Text style={styles.value}>{API_URL}</Text>
        <Text style={styles.meta}>
          Update `EXPO_PUBLIC_API_URL` when switching between emulator, simulator, and real device testing.
        </Text>
      </Card>

      <View style={styles.actions}>
        <Button title="Logout" variant="danger" onPress={handleLogout} />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
  },
  label: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  value: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "800",
  },
  meta: {
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 22,
  },
  actions: {
    gap: spacing.md,
  },
});
