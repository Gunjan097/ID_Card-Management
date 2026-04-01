import { useFocusEffect, useNavigation, useRoute } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { Alert, Image, StyleSheet, Text, View } from "react-native";
import { deleteStudents, fetchStudentById } from "../../api/students";
import { Button } from "../../components/Button";
import { Card } from "../../components/Card";
import { Loader } from "../../components/Loader";
import { Screen } from "../../components/Screen";
import { colors, radius, spacing } from "../../constants/theme";
import { formatDate, initialsFromName, resolveAssetUrl } from "../../utils/formatters";

const Field = ({ label, value }) => (
  <View style={styles.field}>
    <Text style={styles.fieldLabel}>{label}</Text>
    <Text style={styles.fieldValue}>{value || "Not provided"}</Text>
  </View>
);

export const StudentDetailsScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadStudent = useCallback(async () => {
    setLoading(true);
    try {
      setStudent(await fetchStudentById(route.params.studentId));
    } catch (error) {
      Alert.alert("Unable to load student", error.message);
    } finally {
      setLoading(false);
    }
  }, [route.params.studentId]);

  useFocusEffect(
    useCallback(() => {
      loadStudent();
    }, [loadStudent])
  );

  const handleDelete = () => {
    Alert.alert("Delete student", "This action cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteStudents([route.params.studentId]);
            navigation.goBack();
          } catch (error) {
            Alert.alert("Delete failed", error.message);
          }
        },
      },
    ]);
  };

  if (loading) return <Loader />;
  if (!student) return <Screen scroll={false} contentStyle={{ flex: 1 }} />;

  const imageUri = resolveAssetUrl(student.photo);

  return (
    <Screen>
      <Card style={styles.heroCard}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarFallback}>
            <Text style={styles.initials}>{initialsFromName(student.name)}</Text>
          </View>
        )}

        <Text style={styles.name}>{student.name}</Text>
        <Text style={styles.meta}>
          {student.className} • Roll No {student.rollNo || "Not assigned"}
        </Text>
      </Card>

      <Card style={styles.fieldsCard}>
        <Field label="Date of Birth" value={formatDate(student.dob)} />
        <Field label="Gender" value={student.gender} />
        <Field label="Phone 1" value={student.phone1} />
        <Field label="Phone 2" value={student.phone2} />
        <Field label="Father Name" value={student.fatherName} />
        <Field label="Mother Name" value={student.motherName} />
        <Field label="Unique ID" value={student.uniqueId} />
        <Field label="GR No" value={student.grNo} />
        <Field label="RFID No" value={student.rfidNo} />
        <Field label="Aadhar Number" value={student.aadharNumber} />
      </Card>

      <View style={styles.actions}>
        <Button title="Edit Student" onPress={() => navigation.navigate("StudentForm", { studentId: student.id })} />
        <Button title="Delete Student" variant="danger" onPress={handleDelete} />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  heroCard: {
    alignItems: "center",
    gap: spacing.sm,
  },
  avatar: {
    width: 108,
    height: 108,
    borderRadius: radius.lg,
  },
  avatarFallback: {
    width: 108,
    height: 108,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  initials: {
    color: colors.primaryDark,
    fontSize: 34,
    fontWeight: "800",
  },
  name: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "800",
  },
  meta: {
    color: colors.textMuted,
    fontSize: 14,
  },
  fieldsCard: {
    gap: spacing.md,
  },
  field: {
    gap: 4,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  fieldLabel: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  fieldValue: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "600",
  },
  actions: {
    gap: spacing.md,
  },
});
