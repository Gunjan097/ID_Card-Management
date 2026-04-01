import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Card } from "./Card";
import { colors, radius, spacing } from "../constants/theme";
import { formatDate, initialsFromName, resolveAssetUrl } from "../utils/formatters";

export const StudentCard = ({ student, onPress }) => {
  const imageUri = resolveAssetUrl(student.photo);

  return (
    <Pressable onPress={onPress}>
      <Card style={styles.card}>
        <View style={styles.row}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarFallback}>
              <Text style={styles.initials}>{initialsFromName(student.name)}</Text>
            </View>
          )}
          <View style={styles.content}>
            <View style={styles.headingRow}>
              <Text style={styles.name}>{student.name}</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{student.className}</Text>
              </View>
            </View>
            <Text style={styles.meta}>Roll No: {student.rollNo || "Not set"}</Text>
            <Text style={styles.meta}>Unique ID: {student.uniqueId || "Not set"}</Text>
            <Text style={styles.meta}>DOB: {formatDate(student.dob)}</Text>
          </View>
        </View>
      </Card>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: spacing.md,
  },
  row: {
    flexDirection: "row",
    gap: spacing.md,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
  },
  avatarFallback: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  initials: {
    color: colors.primaryDark,
    fontSize: 22,
    fontWeight: "800",
  },
  content: {
    flex: 1,
    gap: 4,
  },
  headingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  name: {
    flex: 1,
    color: colors.text,
    fontSize: 17,
    fontWeight: "800",
  },
  badge: {
    borderRadius: radius.pill,
    backgroundColor: "#ecfeff",
    borderWidth: 1,
    borderColor: "#a5f3fc",
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  badgeText: {
    color: colors.primaryDark,
    fontSize: 12,
    fontWeight: "700",
  },
  meta: {
    color: colors.textMuted,
    fontSize: 13,
  },
});
