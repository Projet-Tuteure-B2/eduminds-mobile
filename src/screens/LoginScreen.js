import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, shadows, font, btn } from '../theme';

export default function LoginScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(true);
  const pwRef = useRef(null);

  const handleLogin = () => {
    if (!email || !password) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.replace('Home');
    }, 1000);
  };

  return (
    <LinearGradient colors={[colors.parcheminWarm, colors.parchemin]} style={[styles.root, { paddingTop: insets.top }]}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          
          {/* Logo + marque */}
          <View style={styles.markWrap}>
            <LinearGradient colors={['#7A6589', '#6D597A', '#5A4866']} style={styles.mark}>
              <Ionicons name="sparkles" size={28} color={colors.parchemin} />
            </LinearGradient>
          </View>

          <View style={styles.header}>
            <Text style={[font.display, { fontSize: 32, marginBottom: 8 }]}>
              Bon retour,{'\n'}<Text style={{ color: colors.violet, fontStyle: 'italic' }}>étudiant</Text>
            </Text>
            <Text style={[font.body2, { color: colors.muted }]}>Connecte-toi pour reprendre tes révisions.</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.fieldGroup}>
              <Text style={[font.label, { marginBottom: 8 }]}>Email</Text>
              <View style={styles.inputRow}>
                <Ionicons name="mail-outline" size={18} color={colors.muted} style={{ marginRight: 10 }} />
                <TextInput
                  style={styles.input}
                  placeholder="marcel@univ.cm"
                  placeholderTextColor={colors.mutedLight}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  returnKeyType="next"
                  onSubmitEditing={() => pwRef.current?.focus()}
                  value={email}
                  onChangeText={setEmail}
                />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                <Text style={font.label}>Mot de passe</Text>
                <TouchableOpacity><Text style={[font.label, { color: colors.violet }]}>Oublié ?</Text></TouchableOpacity>
              </View>
              <View style={styles.inputRow}>
                <Ionicons name="lock-closed-outline" size={18} color={colors.muted} style={{ marginRight: 10 }} />
                <TextInput
                  ref={pwRef}
                  style={styles.input}
                  placeholder="••••••••••"
                  placeholderTextColor={colors.mutedLight}
                  secureTextEntry={!visible}
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setVisible(!visible)}>
                  <Ionicons name={visible ? 'eye-outline' : 'eye-off-outline'} size={18} color={colors.muted} />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity style={styles.rememberRow} onPress={() => setRemember(!remember)}>
              <View style={[styles.checkbox, remember && styles.checkboxOn]}>
                {remember && <Ionicons name="checkmark" size={12} color={colors.white} />}
              </View>
              <Text style={font.body3}>Se souvenir de moi</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[btn.primary, { marginBottom: 24 }]} onPress={handleLogin} disabled={loading}>
              {loading ? <ActivityIndicator color={colors.white} /> : <><Text style={btn.primaryText}>Se connecter</Text><Ionicons name="arrow-forward" size={16} color={colors.white} /></>}
            </TouchableOpacity>

            <View style={styles.divider}><View style={styles.divLine} /><Text style={font.caption}>ou continuer avec</Text><View style={styles.divLine} /></View>

            <View style={{ flexDirection: 'row', gap: 12 }}>
              <TouchableOpacity style={styles.socialBtn}><Text style={{ fontSize: 17, fontWeight: '700', color: '#4285F4' }}>G</Text><Text style={font.body3}>Google</Text></TouchableOpacity>
              <TouchableOpacity style={styles.socialBtn}><Ionicons name="logo-apple" size={18} color={colors.ink} /><Text style={font.body3}>Apple</Text></TouchableOpacity>
            </View>

            <View style={styles.registerRow}>
              <Text style={font.body3}>Pas encore de compte ? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Register')}><Text style={[font.label, { color: colors.violet }]}>S'inscrire</Text></TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: spacing.xxl, paddingTop: 40, paddingBottom: 40 },
  markWrap: { alignItems: 'flex-start', marginBottom: 32 },
  mark: { width: 56, height: 56, borderRadius: 18, alignItems: 'center', justifyContent: 'center', ...shadows.violet },
  header: { marginBottom: 32 },
  form: { gap: 0 },
  fieldGroup: { marginBottom: 20 },
  inputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderWidth: 1, borderColor: colors.sand, borderRadius: radius.sm, paddingHorizontal: 14, ...shadows.xs },
  input: { flex: 1, paddingVertical: 14, fontSize: 14, color: colors.ink },
  rememberRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 24, marginTop: 4 },
  checkbox: { width: 20, height: 20, borderRadius: 6, borderWidth: 1.5, borderColor: colors.sandDark, alignItems: 'center', justifyContent: 'center' },
  checkboxOn: { backgroundColor: colors.violet, borderColor: colors.violet },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 },
  divLine: { flex: 1, height: 1, backgroundColor: colors.sand },
  socialBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.sand, borderRadius: radius.sm, paddingVertical: 13, ...shadows.xs },
  registerRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
});