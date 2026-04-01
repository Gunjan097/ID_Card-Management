import { StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors, radius, spacing } from "../constants/theme";

export const StatCard = ({ label, value, tone = "primary" }) => {
  const gradients = {
    primary: ["#0f766e", "#115e59"],
    amber: ["#d97706", "#b45309"],
    stone: ["#57534e", "#292524"],
  };

  return (
    <LinearGradient colors={gradients[tone]} style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 120,
    borderRadius: radius.lg,
    padding: spacing.lg,
    justifyContent: "space-between",
  },
  label: {
    color: "rgba(255,255,255,0.78)",
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.7,
  },
  value: {
    color: colors.white,
    fontSize: 32,
    fontWeight: "800",
  },
});
