import { useFocusEffect, useNavigation, useRoute } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { fetchClasses } from "../../api/classes";
import { createStudent, fetchStudentById, updateStudent } from "../../api/students";
import { Button } from "../../components/Button";
import { Card } from "../../components/Card";
import { Input } from "../../components/Input";
import { Loader } from "../../components/Loader";
import { Screen } from "../../components/Screen";
import { colors, spacing } from "../../constants/theme";

const defaultForm = {
  name: "",
  rollNo: "",
  uniqueId: "",
  grNo: "",
  rfidNo: "",
  dob: "",
  phone1: "",
  phone2: "",
  aadharNumber: "",
  fatherName: "",
  motherName: "",
  gender: "",
  className: "",
};

export const StudentFormScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const studentId = route.params?.studentId;
  const [form, setForm] = useState(defaultForm);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(Boolean(studentId));
  const [saving, setSaving] = useState(false);

  const loadFormData = useCallback(async () => {
    setLoading(true);
    try {
      const [classList, student] = await Promise.all([
        fetchClasses(),
        studentId ? fetchStudentById(studentId) : Promise.resolve(null),
      ]);
      setClasses(classList);
      if (student) {
        setForm({
          name: student.name || "",
          rollNo: student.rollNo || "",
          uniqueId: student.uniqueId || "",
          grNo: student.grNo || "",
          rfidNo: student.rfidNo || "",
          dob: student.dob || "",
          phone1: student.phone1 || "",
          phone2: student.phone2 || "",
          aadharNumber: student.aadharNumber || "",
          fatherName: student.fatherName || "",
          motherName: student.motherName || "",
          gender: student.gender || "",
          className: student.className || "",
        });
      } else if (classList.length) {
        setForm((current) => ({
          ...current,
          className: current.className || classList[0],
        }));
      }
    } catch (error) {
      Alert.alert("Unable to prepare form", error.message);
    } finally {
      setLoading(false);
    }
  }, [studentId]);

  useFocusEffect(
    useCallback(() => {
      loadFormData();
    }, [loadFormData])
  );

  const updateField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSave = async () => {
    if (!form.name.trim() || !form.className.trim()) {
      Alert.alert("Required fields missing", "Name and class are required.");
      return;
    }

    setSaving(true);
    try {
      if (studentId) {
        await updateStudent(studentId, form);
      } else {
        await createStudent(form);
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert("Save failed", error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <Screen>
      <Card style={styles.formCard}>
        <Text style={styles.helper}>
          Use one of the existing classes: {classes.length ? classes.join(", ") : "No classes yet"}
        </Text>

        <Input label="Student Name" value={form.name} onChangeText={(value) => updateField("name", value)} />
        <Input label="Class Name" value={form.className} onChangeText={(value) => updateField("className", value)} />
        <Input label="Roll Number" value={form.rollNo} onChangeText={(value) => updateField("rollNo", value)} />
        <Input label="Unique ID" value={form.uniqueId} onChangeText={(value) => updateField("uniqueId", value)} />
        <Input label="GR Number" value={form.grNo} onChangeText={(value) => updateField("grNo", value)} />
        <Input label="RFID Number" value={form.rfidNo} onChangeText={(value) => updateField("rfidNo", value)} />
        <Input label="Date of Birth" value={form.dob} onChangeText={(value) => updateField("dob", value)} placeholder="YYYY-MM-DD" />
        <Input label="Gender" value={form.gender} onChangeText={(value) => updateField("gender", value)} />
        <Input label="Phone 1" value={form.phone1} onChangeText={(value) => updateField("phone1", value)} keyboardType="phone-pad" />
        <Input label="Phone 2" value={form.phone2} onChangeText={(value) => updateField("phone2", value)} keyboardType="phone-pad" />
        <Input label="Father Name" value={form.fatherName} onChangeText={(value) => updateField("fatherName", value)} />
        <Input label="Mother Name" value={form.motherName} onChangeText={(value) => updateField("motherName", value)} />
        <Input label="Aadhar Number" value={form.aadharNumber} onChangeText={(value) => updateField("aadharNumber", value)} />

        <View style={styles.actions}>
          <Button title={studentId ? "Update Student" : "Create Student"} onPress={handleSave} loading={saving} />
        </View>
      </Card>
    </Screen>
  );
};

const styles = StyleSheet.create({
  formCard: {
    gap: spacing.md,
  },
  helper: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 20,
  },
  actions: {
    marginTop: spacing.sm,
  },
});
