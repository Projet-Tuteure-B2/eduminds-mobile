// ╔══════════════════════════════════════════════════════════════════════════╗
// ║  App.js — Point d'entrée et navigation racine de EduMinds.               ║
// ║                                                                          ║
// ║  Structure :                                                             ║
// ║   · RootStack  : Splash → Login/Register/Onboarding → Main               ║
// ║   · MainTabs   : 5 onglets (Home, Subjects, Planning, Challenge, Import) ║
// ║   · Chaque onglet a son propre stack pour empiler les détails            ║
// ╚══════════════════════════════════════════════════════════════════════════╝
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import { colors, radius, shadows } from './src/theme';

// ─── Écrans d'authentification & onboarding ───────────────────────────────────
import SplashScreen       from './src/screens/SplashScreen';
import LoginScreen        from './src/screens/LoginScreen';
import RegisterScreen     from './src/screens/RegisterScreen';
import OnboardingScreen   from './src/screens/OnboardingScreen';

// ─── Écrans des onglets ───────────────────────────────────────────────────────
import HomeScreen         from './src/screens/HomeScreen';
import SubjectsScreen     from './src/screens/SubjectsScreen';
import PlanningScreen     from './src/screens/PlanningScreen';
import ChallengeScreen    from './src/screens/ChallengeScreen';
import ImportScreen       from './src/screens/ImportScreen';

// ─── Écrans détaillés (poussés par les onglets) ───────────────────────────────
import SubjectDetailScreen  from './src/screens/SubjectDetailScreen';
import ReviewSessionScreen  from './src/screens/ReviewSessionScreen';
import DiagnosticScreen     from './src/screens/DiagnosticScreen';
import SessionResultsScreen from './src/screens/SessionResultsScreen';
import ChallengeLiveScreen  from './src/screens/ChallengeLiveScreen';
import NotificationsScreen  from './src/screens/NotificationsScreen';
import ProfileScreen        from './src/screens/ProfileScreen';

const RootStack = createNativeStackNavigator();
const Tab       = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();
const RevStack  = createNativeStackNavigator();
const ChalStack = createNativeStackNavigator();

// ─── Sous-pile "Accueil" ──────────────────────────────────────────────────────
function HomeStackNav() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="HomeMain"        component={HomeScreen} />
      <HomeStack.Screen name="Notifications"   component={NotificationsScreen} />
      <HomeStack.Screen name="Profile"         component={ProfileScreen} />
      <HomeStack.Screen name="SubjectDetail"   component={SubjectDetailScreen} />
      <HomeStack.Screen name="ReviewSession"   component={ReviewSessionScreen} />
      <HomeStack.Screen name="SessionResults"  component={SessionResultsScreen} />
      <HomeStack.Screen name="Diagnostic"      component={DiagnosticScreen} />
    </HomeStack.Navigator>
  );
}

// ─── Sous-pile "Réviser" ──────────────────────────────────────────────────────
function SubjectsStackNav() {
  return (
    <RevStack.Navigator screenOptions={{ headerShown: false }}>
      <RevStack.Screen name="SubjectsList"    component={SubjectsScreen} />
      <RevStack.Screen name="SubjectDetail"   component={SubjectDetailScreen} />
      <RevStack.Screen name="ReviewSession"   component={ReviewSessionScreen} />
      <RevStack.Screen name="SessionResults"  component={SessionResultsScreen} />
      <RevStack.Screen name="Diagnostic"      component={DiagnosticScreen} />
    </RevStack.Navigator>
  );
}

// ─── Sous-pile "Challenge" ────────────────────────────────────────────────────
function ChallengeStackNav() {
  return (
    <ChalStack.Navigator screenOptions={{ headerShown: false }}>
      <ChalStack.Screen name="ChallengeMain" component={ChallengeScreen} />
      <ChalStack.Screen name="ChallengeLive" component={ChallengeLiveScreen} />
    </ChalStack.Navigator>
  );
}

// ─── Configuration des onglets ────────────────────────────────────────────────
const TAB_CONFIG = [
  { name: 'Home',      label: 'Accueil',   icon: 'home',         iconOut: 'home-outline'         },
  { name: 'Subjects',  label: 'Réviser',   icon: 'albums',       iconOut: 'albums-outline'       },
  { name: 'Planning',  label: 'Planning',  icon: 'calendar',     iconOut: 'calendar-outline'     },
  { name: 'Challenge', label: 'Challenge', icon: 'trophy',       iconOut: 'trophy-outline'       },
  { name: 'Import',    label: 'Cours',     icon: 'cloud-upload', iconOut: 'cloud-upload-outline' },
];

// ─── Barre d'onglets personnalisée ────────────────────────────────────────────
function CustomTabBar({ state, navigation }) {
  return (
    <View style={styles.tabBar}>
      {state.routes.map((route, index) => {
        const cfg    = TAB_CONFIG[index];
        const active = state.index === index;
        return (
          <TouchableOpacity
            key={route.key}
            style={styles.tabItem}
            onPress={() => navigation.navigate(route.name)}
            activeOpacity={0.7}
          >
            <View style={[styles.tabIconWrap, active && styles.tabIconWrapActive]}>
              <Ionicons
                name={active ? cfg.icon : cfg.iconOut}
                size={20}
                color={active ? colors.violet : colors.muted}
              />
            </View>
            <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>
              {cfg.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// ─── Onglets principaux ───────────────────────────────────────────────────────
function MainTabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home"      component={HomeStackNav} />
      <Tab.Screen name="Subjects"  component={SubjectsStackNav} />
      <Tab.Screen name="Planning"  component={PlanningScreen} />
      <Tab.Screen name="Challenge" component={ChallengeStackNav} />
      <Tab.Screen name="Import"    component={ImportScreen} />
    </Tab.Navigator>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" backgroundColor={colors.parchemin} translucent />
      <NavigationContainer>
        <RootStack.Navigator
          initialRouteName="Splash"
          screenOptions={{ headerShown: false, animation: 'fade' }}
        >
          <RootStack.Screen name="Splash"     component={SplashScreen} />
          <RootStack.Screen name="Login"      component={LoginScreen} />
          <RootStack.Screen name="Register"   component={RegisterScreen} />
          <RootStack.Screen name="Onboarding" component={OnboardingScreen} />
          <RootStack.Screen name="Main"       component={MainTabs} />
        </RootStack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

// ─── Styles de la barre d'onglets ─────────────────────────────────────────────
const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(226,222,195,0.6)',
    paddingTop: 6,
    paddingBottom: 24,
    paddingHorizontal: 8,
    ...shadows.sm,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  tabIconWrap: {
    width: 44,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIconWrapActive: {
    backgroundColor: colors.violetSoft,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: colors.muted,
  },
  tabLabelActive: {
    color: colors.violet,
    fontWeight: '600',
  },
});
