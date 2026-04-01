import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Screen } from "../../components/Screen";
import { Input } from "../../components/Input";
import { Button } from "../../components/Button";
import { Card } from "../../components/Card";
import { colors, radius, spacing } from "../../constants/theme";
import { useAuth } from "../../context/AuthContext";
import { useAsync } from "../../hooks/useAsync";
import { useState } from "react";
import { API_URL } from "../../config/env";

export const LoginScreen = () => {
  const { signIn } = useAuth();
  const { loading, run } = useAsync();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Missing details", "Enter both email and password.");
      return;
    }

    try {
      await run(() => signIn({ email: email.trim(), password }));
    } catch (error) {
      Alert.alert("Login failed", error.message);
    }
  };

  return (
    <Screen contentStyle={{ flexGrow: 1, justifyContent: "center" }}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <LinearGradient colors={["#0f766e", "#115e59", "#134e4a"]} style={styles.hero}>
          <Text style={styles.heroEyebrow}>School Operations</Text>
          <Text style={styles.heroTitle}>Move ID card management to mobile.</Text>
          <Text style={styles.heroCopy}>
            Built for school accounts using your existing backend API.
          </Text>
        </LinearGradient>

        <Card style={styles.formCard}>
          <View style={styles.formHeader}>
            <Text style={styles.formTitle}>School Login</Text>
            <Text style={styles.formSubtitle}>Current API: {API_URL}</Text>
          </View>

          <Input
            label="Email"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            placeholder="school@example.com"
          />

          <Input
            label="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            placeholder="Enter password"
          />

          <Button title="Sign In" loading={loading} onPress={handleSubmit} />
        </Card>
      </KeyboardAvoidingView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  hero: {
    borderRadius: radius.lg,
    padding: spacing.xl,
    gap: spacing.sm,
  },
  heroEyebrow: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  heroTitle: {
    color: colors.white,
    fontSize: 31,
    lineHeight: 38,
    fontWeight: "800",
  },
  heroCopy: {
    color: "rgba(255,255,255,0.88)",
    fontSize: 15,
    lineHeight: 22,
  },
  formCard: {
    marginTop: -20,
    gap: spacing.md,
  },
  formHeader: {
    gap: 4,
  },
  formTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "800",
  },
  formSubtitle: {
    color: colors.textMuted,
    fontSize: 13,
  },
});
