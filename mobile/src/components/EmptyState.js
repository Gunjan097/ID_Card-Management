import { StyleSheet, Text, View } from "react-native";
import { Card } from "./Card";
import { colors, spacing } from "../constants/theme";

export const EmptyState = ({ title, description }) => (
  <Card style={styles.card}>
    <View style={styles.icon} />
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.description}>{description}</Text>
  </Card>
);

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
  },
  icon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.surfaceMuted,
    marginBottom: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "700",
  },
  description: {
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center",
    marginTop: spacing.sm,
  },
});
