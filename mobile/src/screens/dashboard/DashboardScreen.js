import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { fetchClasses } from "../../api/classes";
import { fetchStudents } from "../../api/students";
import { Card } from "../../components/Card";
import { EmptyState } from "../../components/EmptyState";
import { Screen } from "../../components/Screen";
import { SectionHeader } from "../../components/SectionHeader";
import { StatCard } from "../../components/StatCard";
import { StudentCard } from "../../components/StudentCard";
import { colors, spacing } from "../../constants/theme";
import { useAuth } from "../../context/AuthContext";

export const DashboardScreen = () => {
  const navigation = useNavigation();
  const { user } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [summary, setSummary] = useState({
    classes: [],
    students: [],
    total: 0,
  });

  const loadDashboard = useCallback(async () => {
    setRefreshing(true);
    try {
      const [classes, studentResponse] = await Promise.all([
        fetchClasses(),
        fetchStudents({ page: 1, limit: 5 }),
      ]);
      setSummary({
        classes,
        students: studentResponse.students || [],
        total: studentResponse.total || 0,
      });
    } catch (error) {
      Alert.alert("Unable to load dashboard", error.message);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadDashboard();
    }, [loadDashboard])
  );

  return (
    <Screen refreshing={refreshing} onRefresh={loadDashboard}>
      <SectionHeader
        eyebrow="Overview"
        title={user?.name || "School Dashboard"}
        subtitle="Track classes, student growth, and recent additions from one mobile console."
      />

      <View style={styles.statsRow}>
        <StatCard label="Classes" value={summary.classes.length} />
        <StatCard label="Students" value={summary.total} tone="amber" />
      </View>

      <Card style={styles.signalCard}>
        <Text style={styles.signalTitle}>Operational Signal</Text>
        <Text style={styles.signalCopy}>
          {summary.total === 0
            ? "No students added yet. Start by creating classes, then add your first student profile."
            : `${summary.total} student records are live across ${summary.classes.length} classes.`}
        </Text>
      </Card>

      <SectionHeader
        eyebrow="Recent Students"
        title="Latest entries"
        subtitle="Tap any profile to inspect or edit details."
      />

      {summary.students.length ? (
        summary.students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            onPress={() =>
              navigation.navigate("Students", {
                screen: "StudentDetails",
                params: { studentId: student.id },
              })
            }
          />
        ))
      ) : (
        <EmptyState
          title="No student records yet"
          description="Create classes first, then add students from the Students tab."
        />
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: "row",
    gap: spacing.md,
  },
  signalCard: {
    backgroundColor: "#fff7ed",
  },
  signalTitle: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.1,
    textTransform: "uppercase",
  },
  signalCopy: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 23,
    marginTop: spacing.sm,
  },
});
