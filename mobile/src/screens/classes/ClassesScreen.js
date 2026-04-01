import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { createClass, deleteClass, fetchClasses } from "../../api/classes";
import { Button } from "../../components/Button";
import { Card } from "../../components/Card";
import { EmptyState } from "../../components/EmptyState";
import { Input } from "../../components/Input";
import { Screen } from "../../components/Screen";
import { SectionHeader } from "../../components/SectionHeader";
import { colors, spacing } from "../../constants/theme";
import { useAsync } from "../../hooks/useAsync";

export const ClassesScreen = () => {
  const [classes, setClasses] = useState([]);
  const [className, setClassName] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const { loading, run } = useAsync();

  const loadClasses = useCallback(async () => {
    setRefreshing(true);
    try {
      setClasses(await fetchClasses());
    } catch (error) {
      Alert.alert("Unable to load classes", error.message);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadClasses();
    }, [loadClasses])
  );

  const handleCreate = async () => {
    if (!className.trim()) {
      Alert.alert("Class name required", "Enter a class name before saving.");
      return;
    }

    try {
      await run(() => createClass(className.trim()));
      setClassName("");
      await loadClasses();
    } catch (error) {
      Alert.alert("Could not save class", error.message);
    }
  };

  const handleDelete = (name) => {
    Alert.alert("Delete class", `Remove ${name}?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteClass(name);
            await loadClasses();
          } catch (error) {
            Alert.alert("Could not delete class", error.message);
          }
        },
      },
    ]);
  };

  return (
    <Screen refreshing={refreshing} onRefresh={loadClasses}>
      <SectionHeader
        eyebrow="Structure"
        title="Class Management"
        subtitle="Keep sections organized so student records stay clean and searchable."
      />

      <Card style={styles.formCard}>
        <Input
          label="New Class"
          value={className}
          onChangeText={setClassName}
          placeholder="Example: Class 10 A"
        />
        <Button title="Add Class" onPress={handleCreate} loading={loading} />
      </Card>

      {classes.length ? (
        <View style={styles.list}>
          {classes.map((item) => (
            <Card key={item} style={styles.classCard}>
              <View style={styles.classInfo}>
                <Text style={styles.classTitle}>{item}</Text>
                <Text style={styles.classMeta}>Ready for student assignment</Text>
              </View>
              <Button title="Delete" variant="danger" onPress={() => handleDelete(item)} />
            </Card>
          ))}
        </View>
      ) : (
        <EmptyState
          title="No classes yet"
          description="Create your first class to start organising students on mobile."
        />
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  formCard: {
    gap: spacing.md,
  },
  list: {
    gap: spacing.md,
  },
  classCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  classInfo: {
    flex: 1,
    gap: 4,
  },
  classTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "800",
  },
  classMeta: {
    color: colors.textMuted,
    fontSize: 13,
  },
});
