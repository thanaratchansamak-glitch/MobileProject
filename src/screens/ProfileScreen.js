import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Platform,
  StatusBar,
  Modal,
  Alert,
  TextInput,
  Image,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import {
  Settings,
  Info,
  MessageCircle,
  ChevronRight,
  X,
  Camera,
  Edit3,
} from 'lucide-react-native';
import { getGeminiApiKey, setGeminiApiKey } from '../services/geminiService';
import { updateUserProfile } from '../services/storageService';
import { CuteBoyAvatarSvg, HillsFooterSvg } from '../components/TrashScanIllustrations';

export default function ProfileScreen({ user, onUserUpdated, onLogout }) {
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const [inputKey, setInputKey] = useState('');
  const [editDisplayName, setEditDisplayName] = useState(
    user?.displayName || user?.username || 'Green Lover 🌱'
  );
  const [editFirstName, setEditFirstName] = useState(user?.firstName || '');
  const [editLastName, setEditLastName] = useState(user?.lastName || '');

  useEffect(() => {
    async function loadKey() {
      const k = await getGeminiApiKey();
      setInputKey(k || '');
    }
    loadKey();
  }, []);

  useEffect(() => {
    if (user) {
      setEditDisplayName(user.displayName || user.username || 'Green Lover 🌱');
      setEditFirstName(user.firstName || '');
      setEditLastName(user.lastName || '');
    }
  }, [user]);

  // Pick new avatar image from gallery
  const handlePickAvatar = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const uri = result.assets[0].uri;
        const updated = await updateUserProfile({ avatarUri: uri });
        if (updated && onUserUpdated) {
          onUserUpdated(updated);
        }
      }
    } catch (err) {
      Alert.alert('เลือกรูปภาพ', 'ไม่สามารถเปลี่ยนรูปโปรไฟล์ได้');
    }
  };

  // Save edited name
  const handleSaveProfile = async () => {
    const cleanName = editDisplayName.trim() || 'Green Lover 🌱';
    const updated = await updateUserProfile({
      displayName: cleanName,
      firstName: editFirstName.trim(),
      lastName: editLastName.trim(),
    });
    if (updated && onUserUpdated) {
      onUserUpdated(updated);
    }
    setShowEditModal(false);
    Alert.alert('บันทึกสำเร็จ ✓', 'อัปเดตข้อมูลโปรไฟล์ของคุณเรียบร้อยแล้ว');
  };

  const handleSaveKey = async () => {
    await setGeminiApiKey(inputKey);
    setShowKeyModal(false);
    Alert.alert('บันทึก API Key สำเร็จ ✓', 'Gemini AI Vision พร้อมใช้งานแล้ว');
  };

  const handleLogoutPress = () => {
    Alert.alert('ออกจากระบบ', 'คุณต้องการออกจากระบบใช่หรือไม่?', [
      { text: 'ยกเลิก', style: 'cancel' },
      {
        text: 'ออกจากระบบ',
        style: 'destructive',
        onPress: () => {
          if (onLogout) onLogout();
        },
      },
    ]);
  };

  // Only keep เกี่ยวกับแอป & ติดต่อเรา as requested
  const menuItems = [
    {
      id: 'about',
      title: 'เกี่ยวกับแอป',
      icon: Info,
      onPress: () =>
        Alert.alert(
          'TrashScan v1.0.0 🍃',
          'Scan it. Sort it. Go Green — แอปพลิเคชันสแกนและคัดแยกขยะอัจฉริยะด้วย AI'
        ),
    },
    {
      id: 'contact',
      title: 'ติดต่อเรา',
      icon: MessageCircle,
      onPress: () =>
        Alert.alert('ติดต่อเรา 💬', 'ฝ่ายดูแลผู้ใช้งาน TrashScan\nEmail: thanarat.chan@ku.th'),
    },
  ];

  const currentName = user?.displayName || user?.username || 'Green Lover 🌱';
  const avatarUri = user?.avatarUri || null;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4FBF7" />

      <View style={styles.bottomLandscape} pointerEvents="none">
        <HillsFooterSvg width={450} height={100} />
      </View>

      {/* Top Header with Settings Gear icon on the right */}
      <View style={styles.header}>
        <View style={{ width: 40 }} />
        <Text style={styles.headerTitle}>โปรไฟล์</Text>
        <TouchableOpacity
          style={styles.settingsBtn}
          onPress={() => setShowKeyModal(true)}
          activeOpacity={0.7}
        >
          <Settings size={24} color="#1F2937" strokeWidth={2.2} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* User Avatar & Editable Name */}
        <View style={styles.userProfileSection}>
          <TouchableOpacity
            style={styles.avatarContainer}
            onPress={handlePickAvatar}
            activeOpacity={0.85}
          >
            {avatarUri ? (
              <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
            ) : (
              <CuteBoyAvatarSvg size={104} />
            )}
            <View style={styles.cameraEditBadge}>
              <Camera size={15} color="#FFFFFF" strokeWidth={2.5} />
            </View>
          </TouchableOpacity>

          <View style={styles.nameRow}>
            <Text style={styles.userName}>{currentName}</Text>
            <TouchableOpacity
              style={styles.editNameIconBtn}
              onPress={() => setShowEditModal(true)}
              activeOpacity={0.7}
            >
              <Edit3 size={17} color="#16A34A" strokeWidth={2.4} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.editProfilePillBtn}
            onPress={() => setShowEditModal(true)}
            activeOpacity={0.8}
          >
            <Edit3 size={14} color="#15803D" />
            <Text style={styles.editProfilePillText}>แก้ไขโปรไฟล์</Text>
          </TouchableOpacity>
        </View>

        {/* Menu Navigation List (Only เกี่ยวกับแอป & ติดต่อเรา) */}
        <View style={styles.menuSection}>
          {menuItems.map((item, idx) => {
            const IconComp = item.icon;
            const isLast = idx === menuItems.length - 1;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.menuItem, isLast && { borderBottomWidth: 0 }]}
                onPress={item.onPress}
                activeOpacity={0.7}
              >
                <IconComp size={20} color="#1F2937" strokeWidth={2.2} />
                <Text style={styles.menuTitle}>{item.title}</Text>
                <ChevronRight size={18} color="#94A3B8" />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={handleLogoutPress}
          activeOpacity={0.8}
        >
          <Text style={styles.logoutBtnText}>ออกจากระบบ</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal visible={showEditModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>แก้ไขโปรไฟล์ ✏️</Text>
              <TouchableOpacity onPress={() => setShowEditModal(false)}>
                <X size={22} color="#6B7280" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.changePhotoRowBtn}
              onPress={handlePickAvatar}
              activeOpacity={0.8}
            >
              <Camera size={18} color="#16A34A" />
              <Text style={styles.changePhotoText}>เปลี่ยนรูปโปรไฟล์จากอัลบั้ม</Text>
            </TouchableOpacity>

            <Text style={styles.fieldLabel}>ชื่อที่ใช้แสดง (Display Name)</Text>
            <TextInput
              style={styles.keyInput}
              placeholder="กรอกชื่อที่ต้องการแสดง"
              placeholderTextColor="#9CA3AF"
              value={editDisplayName}
              onChangeText={setEditDisplayName}
            />

            <Text style={styles.fieldLabel}>ชื่อจริง (First Name)</Text>
            <TextInput
              style={styles.keyInput}
              placeholder="กรอกชื่อจริง"
              placeholderTextColor="#9CA3AF"
              value={editFirstName}
              onChangeText={setEditFirstName}
            />

            <Text style={styles.fieldLabel}>นามสกุล (Last Name)</Text>
            <TextInput
              style={styles.keyInput}
              placeholder="กรอกนามสกุล"
              placeholderTextColor="#9CA3AF"
              value={editLastName}
              onChangeText={setEditLastName}
            />

            <TouchableOpacity style={styles.saveKeyBtn} onPress={handleSaveProfile}>
              <Text style={styles.saveKeyBtnText}>บันทึกการเปลี่ยนแปลง</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Gemini API Key Modal (Triggered via Settings Gear) */}
      <Modal visible={showKeyModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>การตั้งค่า Gemini AI 🔑</Text>
              <TouchableOpacity onPress={() => setShowKeyModal(false)}>
                <X size={22} color="#6B7280" />
              </TouchableOpacity>
            </View>

            <Text style={styles.keyPromptText}>
              ใส่ Google Gemini API Key เพื่อเปิดใช้งานระบบ AI วิเคราะห์ภาพขยะอัตโนมัติ:
            </Text>

            <TextInput
              style={styles.keyInput}
              placeholder="AIzaSy..."
              placeholderTextColor="#9CA3AF"
              value={inputKey}
              onChangeText={setInputKey}
              autoCapitalize="none"
              autoCorrect={false}
            />

            <TouchableOpacity style={styles.saveKeyBtn} onPress={handleSaveKey}>
              <Text style={styles.saveKeyBtnText}>บันทึก API Key</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4FBF7',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 16 : 0,
  },
  bottomLandscape: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },
  settingsBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 40,
  },
  userProfileSection: {
    alignItems: 'center',
    marginBottom: 28,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 14,
  },
  avatarImage: {
    width: 104,
    height: 104,
    borderRadius: 52,
    borderWidth: 3,
    borderColor: '#86EFAC',
  },
  cameraEditBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderColor: '#FFFFFF',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  userName: {
    fontSize: 22,
    fontWeight: '900',
    color: '#111827',
  },
  editNameIconBtn: {
    padding: 4,
  },
  editProfilePillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
  },
  editProfilePillText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#15803D',
  },
  menuSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    overflow: 'hidden',
    marginBottom: 22,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 14,
  },
  menuTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '800',
    color: '#1F2937',
  },
  logoutBtn: {
    backgroundColor: '#FEE2E2',
    paddingVertical: 15,
    borderRadius: 26,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  logoutBtnText: {
    color: '#DC2626',
    fontSize: 15.5,
    fontWeight: '800',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    padding: 24,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },
  changePhotoRowBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: '#BBF7D0',
    paddingVertical: 12,
    borderRadius: 16,
    marginBottom: 16,
  },
  changePhotoText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#15803D',
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 6,
  },
  keyPromptText: {
    fontSize: 13,
    color: '#4B5563',
    lineHeight: 20,
    marginBottom: 16,
  },
  keyInput: {
    backgroundColor: '#F3F4F6',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: '#111827',
    marginBottom: 14,
    fontWeight: '600',
  },
  saveKeyBtn: {
    backgroundColor: '#22C55E',
    paddingVertical: 14,
    borderRadius: 22,
    alignItems: 'center',
    marginTop: 4,
  },
  saveKeyBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});
