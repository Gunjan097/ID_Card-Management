import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback, useDeferredValue, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { fetchClasses } from "../../api/classes";
import { fetchStudents } from "../../api/students";
import { Button } from "../../components/Button";
import { EmptyState } from "../../components/EmptyState";
import { FilterChip } from "../../components/FilterChip";
import { Screen } from "../../components/Screen";
import { SectionHeader } from "../../components/SectionHeader";
import { StudentCard } from "../../components/StudentCard";
import { colors, radius, spacing } from "../../constants/theme";

export const StudentsScreen = () => {
  const navigation = useNavigation();
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const deferredSearch = useDeferredValue(search);

  const loadData = useCallback(
    async (nextPage = page, className = selectedClass, searchTerm = deferredSearch) => {
      setRefreshing(true);
      try {
        const [classList, studentResponse] = await Promise.all([
          fetchClasses(),
          fetchStudents({
            page: nextPage,
            limit: 10,
            className,
            search: searchTerm.trim(),
          }),
        ]);

        setClasses(classList);
        setStudents(studentResponse.students || []);
        setPages(studentResponse.pages || 1);
        setTotal(studentResponse.total || 0);
      } catch (error) {
        Alert.alert("Unable to load students", error.message);
      } finally {
        setRefreshing(false);
      }
    },
    [deferredSearch, page, selectedClass]
  );

  useFocusEffect(
    useCallback(() => {
      loadData(page, selectedClass, deferredSearch);
    }, [loadData, page, selectedClass, deferredSearch])
  );

  const handleFilter = async (className) => {
    setSelectedClass(className);
    setPage(1);
    await loadData(1, className, deferredSearch);
  };

  const handleSearchChange = async (value) => {
    setSearch(value);
    setPage(1);
  };

  const handlePageChange = async (direction) => {
    const nextPage = direction === "next" ? Math.min(page + 1, pages) : Math.max(page - 1, 1);
    setPage(nextPage);
    await loadData(nextPage, selectedClass, deferredSearch);
  };

  return (
    <Screen refreshing={refreshing} onRefresh={() => loadData()}>
      <SectionHeader
        eyebrow="Records"
        title="Students"
        subtitle="Search, filter by class, and open any student for full profile editing."
        right={<Button title="Add" onPress={() => navigation.navigate("StudentForm")} />}
      />

      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color={colors.textMuted} />
        <TextInput
          value={search}
          onChangeText={handleSearchChange}
          placeholder="Search by name, roll no, or unique ID"
          placeholderTextColor={colors.textMuted}
          style={styles.searchInput}
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        <FilterChip label="All" active={!selectedClass} onPress={() => handleFilter("")} />
        {classes.map((className) => (
          <FilterChip
            key={className}
            label={className}
            active={selectedClass === className}
            onPress={() => handleFilter(className)}
          />
        ))}
      </ScrollView>

      <View style={styles.summaryRow}>
        <Text style={styles.summaryText}>
          {total} student{total === 1 ? "" : "s"} found
        </Text>
        <Text style={styles.summaryText}>
          Page {page} of {pages}
        </Text>
      </View>

      {students.length ? (
        students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            onPress={() => navigation.navigate("StudentDetails", { studentId: student.id })}
          />
        ))
      ) : (
        <EmptyState
          title="No matching students"
          description="Try another search term or change the class filter."
        />
      )}

      <View style={styles.pagination}>
        <Pressable
          disabled={page === 1}
          onPress={() => handlePageChange("prev")}
          style={[styles.pageButton, page === 1 && styles.pageDisabled]}
        >
          <Text style={styles.pageLabel}>Previous</Text>
        </Pressable>
        <Pressable
          disabled={page === pages}
          onPress={() => handlePageChange("next")}
          style={[styles.pageButton, page === pages && styles.pageDisabled]}
        >
          <Text style={styles.pageLabel}>Next</Text>
        </Pressable>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  searchBox: {
    minHeight: 52,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  searchInput: {
    flex: 1,
    color: colors.text,
    fontSize: 15,
  },
  chips: {
    gap: spacing.sm,
    paddingRight: spacing.md,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  summaryText: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: "600",
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  pageButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  pageDisabled: {
    opacity: 0.45,
  },
  pageLabel: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "700",
  },
});
