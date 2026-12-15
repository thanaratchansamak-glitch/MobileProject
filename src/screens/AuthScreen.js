import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Alert,
} from 'react-native';
import { User, Lock, UserCheck, Eye, EyeOff } from 'lucide-react-native';
import { RecycleLogoSvg, HillsFooterSvg } from '../components/TrashScanIllustrations';
import { loginUserAccount, registerUserAccount } from '../services/storageService';

export default function AuthScreen({ onLoginSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert('กรอกข้อมูลไม่ครบ', 'กรุณากรอกชื่อผู้ใช้และรหัสผ่าน');
      return;
    }

    if (mode === 'login') {
      const res = await loginUserAccount(username, password);
      if (!res.ok) {
        Alert.alert('เข้าสู่ระบบไม่สำเร็จ', res.error);
        return;
      }
      if (onLoginSuccess) onLoginSuccess(res.user);
    } else {
      if (!firstName.trim() || !lastName.trim()) {
        Alert.alert('กรอกข้อมูลไม่ครบ', 'กรุณากรอกชื่อและนามสกุลของคุณ');
        return;
      }

      const res = await registerUserAccount({
        username,
        password,
        firstName,
        lastName,
      });

      if (!res.ok) {
        Alert.alert('ลงทะเบียนไม่สำเร็จ', res.error);
        return;
      }

      Alert.alert('ลงทะเบียนสำเร็จ 🎉', `ยินดีต้อนรับคุณ ${res.user.displayName}`);
      if (onLoginSuccess) onLoginSuccess(res.user);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#EAFBF0" />

      <View style={styles.bottomLandscape} pointerEvents="none">
        <HillsFooterSvg width={460} height={110} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Brand Logo */}
          <View style={styles.brandSection}>
            <View style={styles.logoCircle}>
              <RecycleLogoSvg size={48} />
            </View>
            <Text style={styles.brandTitle}>TrashScan</Text>
            <Text style={styles.brandTagline}>Scan it. Sort it. Go Green 🍃</Text>
          </View>

          {/* Auth Card */}
          <View style={styles.card}>
            {/* Segmented Mode Switcher */}
            <View style={styles.tabRow}>
              <TouchableOpacity
                style={[styles.tabBtn, mode === 'login' && styles.tabBtnActive]}
                onPress={() => setMode('login')}
                activeOpacity={0.8}
              >
                <Text style={[styles.tabText, mode === 'login' && styles.tabTextActive]}>
                  เข้าสู่ระบบ
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.tabBtn, mode === 'register' && styles.tabBtnActive]}
                onPress={() => setMode('register')}
                activeOpacity={0.8}
              >
                <Text style={[styles.tabText, mode === 'register' && styles.tabTextActive]}>
                  ลงทะเบียน
                </Text>
              </TouchableOpacity>
            </View>

            {/* Register Only Fields: First Name & Last Name */}
            {mode === 'register' && (
              <>
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>ชื่อจริง (First Name)</Text>
                  <View style={styles.inputBox}>
                    <UserCheck size={18} color="#64748B" />
                    <TextInput
                      style={styles.textInput}
                      placeholder="กรอกชื่อจริง"
                      placeholderTextColor="#94A3B8"
                      value={firstName}
                      onChangeText={setFirstName}
                    />
                  </View>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>นามสกุล (Last Name)</Text>
                  <View style={styles.inputBox}>
                    <UserCheck size={18} color="#64748B" />
                    <TextInput
                      style={styles.textInput}
                      placeholder="กรอกนามสกุล"
                      placeholderTextColor="#94A3B8"
                      value={lastName}
                      onChangeText={setLastName}
                    />
                  </View>
                </View>
              </>
            )}

            {/* Username Field */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>ชื่อผู้ใช้ (Username)</Text>
              <View style={styles.inputBox}>
                <User size={18} color="#64748B" />
                <TextInput
                  style={styles.textInput}
                  placeholder="กรอกชื่อผู้ใช้"
                  placeholderTextColor="#94A3B8"
                  value={username}
                  onChangeText={setUsername}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>

            {/* Password Field */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>รหัสผ่าน (Password)</Text>
              <View style={styles.inputBox}>
                <Lock size={18} color="#64748B" />
                <TextInput
                  style={styles.textInput}
                  placeholder="กรอกรหัสผ่าน"
                  placeholderTextColor="#94A3B8"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  activeOpacity={0.7}
                >
                  {showPassword ? (
                    <EyeOff size={18} color="#64748B" />
                  ) : (
                    <Eye size={18} color="#64748B" />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            {/* Primary Submit Button */}
            <TouchableOpacity
              style={styles.submitBtn}
              onPress={handleSubmit}
              activeOpacity={0.85}
            >
              <Text style={styles.submitBtnText}>
                {mode === 'login' ? 'เข้าสู่ระบบ' : 'สมัครสมาชิก'}
              </Text>
            </TouchableOpacity>

            {/* Switch mode link */}
            <TouchableOpacity
              style={styles.switchModeBtn}
              onPress={() => setMode(mode === 'login' ? 'register' : 'login')}
              activeOpacity={0.7}
            >
              <Text style={styles.switchModeText}>
                {mode === 'login'
                  ? 'ยังไม่มีบัญชีผู้ใช้? ลงทะเบียนที่นี่'
                  : 'มีบัญชีผู้ใช้อยู่แล้ว? เข้าสู่ระบบ'}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#EAFBF0',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 20 : 0,
  },
  bottomLandscape: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingVertical: 28,
  },
  brandSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoCircle: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  brandTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#065F46',
    letterSpacing: -0.5,
  },
  brandTagline: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#047857',
    marginTop: 2,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 22,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 5,
  },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    borderRadius: 22,
    padding: 4,
    marginBottom: 20,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 18,
    alignItems: 'center',
  },
  tabBtnActive: {
    backgroundColor: '#22C55E',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#64748B',
  },
  tabTextActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  inputGroup: {
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 6,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 13 : 9,
    gap: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 14.5,
    color: '#111827',
    fontWeight: '600',
  },
  submitBtn: {
    backgroundColor: '#22C55E',
    paddingVertical: 15,
    borderRadius: 24,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  switchModeBtn: {
    marginTop: 16,
    alignItems: 'center',
  },
  switchModeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#16A34A',
  },
});

