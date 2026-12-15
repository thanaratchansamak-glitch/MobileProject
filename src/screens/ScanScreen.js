import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  useWindowDimensions,
  StatusBar,
  Platform,
  Alert,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { ArrowLeft, Zap, Image as ImageIcon, RefreshCw } from 'lucide-react-native';
import Svg, { Path } from 'react-native-svg';

export default function ScanScreen({ onClose, onCapture }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState('back');
  const [flash, setFlash] = useState(false);
  const [busy, setBusy] = useState(false);
  const cameraRef = useRef(null);

  const { width, height } = useWindowDimensions();
  const FRAME_WIDTH = width * 0.78;
  const FRAME_HEIGHT = FRAME_WIDTH * 1.25;

  const toggleFacing = () => {
    setFacing((cur) => (cur === 'back' ? 'front' : 'back'));
  };

  const toggleFlash = () => {
    setFlash((cur) => !cur);
  };

  // Capture with Camera
  const handleSnap = async () => {
    if (!cameraRef.current || busy) return;
    setBusy(true);
    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.5,
        skipProcessing: true,
      });
      if (photo?.uri) {
        onCapture(photo.uri);
      }
    } catch (err) {
      console.log('Camera error:', err);
      onCapture('https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?auto=format&fit=crop&w=800&q=80');
    } finally {
      setBusy(false);
    }
  };

  // Pick from Photo Gallery
  const handlePickGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 0.85,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        onCapture(result.assets[0].uri);
      }
    } catch (err) {
      Alert.alert('เลือกรูปภาพ', 'ไม่สามารถเข้าถึงแกลเลอรีรูปภาพได้');
    }
  };

  if (!permission) {
    return <View style={styles.darkBackground} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#0B130E" />
        <Text style={styles.permTitle}>ต้องการสิทธิ์เข้าถึงกล้อง 📷</Text>
        <Text style={styles.permDesc}>
          TrashScan จำเป็นต้องใช้กล้องเพื่อสแกนและแยกประเภทขยะอัตโนมัติ
        </Text>

        <TouchableOpacity style={styles.permBtn} onPress={requestPermission}>
          <Text style={styles.permBtnText}>อนุญาตให้ใช้กล้อง</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.galleryFallbackBtn} onPress={handlePickGallery}>
          <ImageIcon size={18} color="#FFFFFF" />
          <Text style={styles.galleryFallbackText}>เลือกรูปจากแกลเลอรี</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.closeSimpleBtn} onPress={onClose}>
          <Text style={styles.closeSimpleText}>ย้อนกลับ</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const overlayTopHeight = Math.max((height - FRAME_HEIGHT) / 2 - 48, 86);
  const overlaySideWidth = (width - FRAME_WIDTH) / 2;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Live Camera View */}
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        facing={facing}
        enableTorch={flash}
      />

      {/* Viewfinder Overlay Mask */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        {/* Top mask */}
        <View style={[styles.maskArea, { height: overlayTopHeight }]} />

        {/* Center row with targeting frame */}
        <View style={{ flexDirection: 'row', height: FRAME_HEIGHT }}>
          <View style={[styles.maskArea, { width: overlaySideWidth }]} />
          <View style={[styles.targetFrame, { width: FRAME_WIDTH, height: FRAME_HEIGHT }]}>
            <View style={styles.cornerTL} />
            <View style={styles.cornerTR} />
            <View style={styles.cornerBL} />
            <View style={styles.cornerBR} />
          </View>
          <View style={[styles.maskArea, { width: overlaySideWidth }]} />
        </View>

        {/* Bottom mask with Hint (Screen 2: 🌱 กำลังสแกน... วางวัตถุให้อยู่ในกรอบ) */}
        <View style={[styles.maskArea, { flex: 1, paddingTop: 18 }]}>
          <View style={styles.scanningLabelRow}>
            <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
              <Path
                d="M19 4C19 4 21 13 15 18C9 23 3 18 3 12C3 6 10 4 19 4Z"
                fill="#4ADE80"
              />
              <Path d="M6 18C10 14 14 9 18 5" stroke="#15803D" strokeWidth="2" strokeLinecap="round" />
            </Svg>
            <Text style={styles.targetScanningTitle}>กำลังสแกน...</Text>
          </View>
          <Text style={styles.targetHintText}>วางวัตถุให้อยู่ในกรอบ</Text>
        </View>
      </View>

      {/* Top Header Bar matching Screen 2 */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.whiteBackCircleBtn} onPress={onClose} activeOpacity={0.8}>
          <ArrowLeft size={20} color="#111827" strokeWidth={2.5} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.flashPillBtn, flash && styles.flashPillBtnActive]}
          onPress={toggleFlash}
          activeOpacity={0.8}
        >
          <Zap
            size={15}
            color={flash ? '#FBBF24' : '#FFFFFF'}
            fill={flash ? '#FBBF24' : '#FFFFFF'}
          />
          <Text style={styles.flashPillText}>{flash ? 'ปิดแฟลช' : 'เปิดแฟลช'}</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Controls Bar matching Screen 2 */}
      <View style={styles.bottomBar}>
        {/* Gallery button on the left */}
        <TouchableOpacity
          style={styles.sideIconBtn}
          onPress={handlePickGallery}
          activeOpacity={0.75}
        >
          <ImageIcon size={24} color="#FFFFFF" strokeWidth={2} />
        </TouchableOpacity>

        {/* Big Shutter Button center */}
        <TouchableOpacity
          style={[styles.shutterOuterRing, busy && { opacity: 0.6 }]}
          onPress={handleSnap}
          disabled={busy}
          activeOpacity={0.8}
        >
          <View style={styles.shutterInnerCircle} />
        </TouchableOpacity>

        {/* Flip Camera button on the right */}
        <TouchableOpacity
          style={styles.sideIconBtn}
          onPress={toggleFacing}
          activeOpacity={0.75}
        >
          <RefreshCw size={22} color="#FFFFFF" strokeWidth={2.2} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  darkBackground: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  maskArea: {
    backgroundColor: 'rgba(0, 0, 0, 0.36)',
    alignItems: 'center',
  },
  targetFrame: {
    position: 'relative',
    borderRadius: 28,
  },
  cornerTL: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 44,
    height: 44,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderColor: '#FFFFFF',
    borderTopLeftRadius: 22,
  },
  cornerTR: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 44,
    height: 44,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderColor: '#FFFFFF',
    borderTopRightRadius: 22,
  },
  cornerBL: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 44,
    height: 44,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderColor: '#FFFFFF',
    borderBottomLeftRadius: 22,
  },
  cornerBR: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 44,
    height: 44,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderColor: '#FFFFFF',
    borderBottomRightRadius: 22,
  },
  scanningLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  targetScanningTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    textShadowColor: 'rgba(0, 0, 0, 0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  targetHintText: {
    color: '#F1F5F9',
    fontSize: 13.5,
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  topBar: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 52 : 38,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 10,
  },
  whiteBackCircleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  flashPillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  flashPillBtnActive: {
    backgroundColor: 'rgba(15, 23, 42, 0.88)',
    borderWidth: 1,
    borderColor: '#FBBF24',
  },
  flashPillText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  bottomBar: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 42 : 28,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 34,
    zIndex: 10,
  },
  sideIconBtn: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  shutterOuterRing: {
    width: 78,
    height: 78,
    borderRadius: 39,
    borderWidth: 3.5,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  shutterInnerCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#FFFFFF',
  },
  permissionContainer: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  permTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 10,
    textAlign: 'center',
  },
  permDesc: {
    color: '#94A3B8',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 28,
  },
  permBtn: {
    backgroundColor: '#22C55E',
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 28,
    marginBottom: 14,
    width: '100%',
    alignItems: 'center',
  },
  permBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  galleryFallbackBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#1E293B',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 28,
    marginBottom: 14,
    width: '100%',
    justifyContent: 'center',
  },
  galleryFallbackText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  closeSimpleBtn: {
    paddingVertical: 12,
  },
  closeSimpleText: {
    color: '#94A3B8',
    fontSize: 14,
  },
});
