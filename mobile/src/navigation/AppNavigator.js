import { Ionicons } from "@expo/vector-icons";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Text, View } from "react-native";
import { useAuth } from "../context/AuthContext";
import { colors } from "../constants/theme";
import { Loader } from "../components/Loader";
import { LoginScreen } from "../screens/auth/LoginScreen";
import { DashboardScreen } from "../screens/dashboard/DashboardScreen";
import { ClassesScreen } from "../screens/classes/ClassesScreen";
import { StudentsScreen } from "../screens/students/StudentsScreen";
import { StudentDetailsScreen } from "../screens/students/StudentDetailsScreen";
import { StudentFormScreen } from "../screens/students/StudentFormScreen";
import { SettingsScreen } from "../screens/settings/SettingsScreen";

const RootStack = createNativeStackNavigator();
const StudentsStack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    card: colors.card,
    text: colors.text,
    primary: colors.primary,
    border: colors.border,
  },
};

const AppLogo = () => (
  <View style={{ alignItems: "center" }}>
    <Text style={{ color: colors.text, fontSize: 18, fontWeight: "800" }}>ID Card</Text>
    <Text style={{ color: colors.textMuted, fontSize: 12, fontWeight: "600" }}>Mobile Console</Text>
  </View>
);

const defaultHeader = {
  headerShadowVisible: false,
  headerStyle: { backgroundColor: colors.background },
  headerTintColor: colors.text,
  headerTitleStyle: { fontWeight: "800" },
};

const StudentsNavigator = () => (
  <StudentsStack.Navigator screenOptions={defaultHeader}>
    <StudentsStack.Screen name="StudentsHome" component={StudentsScreen} options={{ title: "Students" }} />
    <StudentsStack.Screen name="StudentDetails" component={StudentDetailsScreen} options={{ title: "Student Profile" }} />
    <StudentsStack.Screen
      name="StudentForm"
      component={StudentFormScreen}
      options={({ route }) => ({
        title: route.params?.studentId ? "Edit Student" : "Add Student",
      })}
    />
  </StudentsStack.Navigator>
);

const MainTabs = () => (
  <Tabs.Navigator
    screenOptions={({ route }) => ({
      headerTitle: () => <AppLogo />,
      headerShadowVisible: false,
      headerStyle: { backgroundColor: colors.background },
      tabBarStyle: {
        backgroundColor: colors.card,
        borderTopColor: colors.border,
        height: 70,
        paddingTop: 8,
        paddingBottom: 10,
      },
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.textMuted,
      tabBarLabelStyle: {
        fontSize: 12,
        fontWeight: "700",
      },
      tabBarIcon: ({ color, size }) => {
        const iconMap = {
          Dashboard: "grid",
          Classes: "layers",
          Students: "people",
          Settings: "settings",
        };
        return <Ionicons name={iconMap[route.name]} size={size} color={color} />;
      },
    })}
  >
    <Tabs.Screen name="Dashboard" component={DashboardScreen} />
    <Tabs.Screen name="Classes" component={ClassesScreen} />
    <Tabs.Screen
      name="Students"
      component={StudentsNavigator}
      options={{ headerShown: false }}
    />
    <Tabs.Screen name="Settings" component={SettingsScreen} />
  </Tabs.Navigator>
);

export const AppNavigator = () => {
  const { token, loading } = useAuth();

  if (loading) return <Loader />;

  return (
    <NavigationContainer theme={navigationTheme}>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {token ? (
          <RootStack.Screen name="App" component={MainTabs} />
        ) : (
          <RootStack.Screen name="Login" component={LoginScreen} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};
