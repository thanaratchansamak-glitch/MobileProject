import React, { useEffect, useState, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  Platform,
  StatusBar,
  Animated,
  Easing,
} from 'react-native';
import { X } from 'lucide-react-native';
import { analyzeWasteWithGemini } from '../services/geminiService';
import {
  CuteLeafAnalyzingSvg,
  ColoredBinSvg,
  HillsFooterSvg,
} from '../components/TrashScanIllustrations';

export default function AnalyzingScreen({ photoUri, onComplete, onCancel }) {
  const [pulseAnim] = useState(new Animated.Value(1));
  const progressAnim = useRef(new Animated.Value(0.22)).current;

  useEffect(() => {
    // Gentle floating pulse animation for the cute leaf character
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.06,
          duration: 850,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 850,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Fast progress bar animation
    Animated.timing(progressAnim, {
      toValue: 0.92,
      duration: 900,
      easing: Easing.out(Easing.quad),
      useNativeDriver: false,
    }).start();

    // Call Gemini Vision immediately without artificial delay
    let isMounted = true;
    const minWait = new Promise((resolve) => setTimeout(resolve, 450));
    const aiAnalysis = analyzeWasteWithGemini(photoUri);

    Promise.all([aiAnalysis, minWait])
      .then(([geminiResult]) => {
        if (isMounted) {
          Animated.timing(progressAnim, {
            toValue: 1,
            duration: 120,
            useNativeDriver: false,
          }).start(() => {
            if (onComplete) onComplete(geminiResult);
          });
        }
      })
      .catch((err) => {
        console.log('Analysis error:', err);
        if (isMounted && onComplete) {
          onComplete({
            isError: true,
            errorTitle: 'ไม่สามารถเก็บข้อมูลนี้ได้ เนื่องจาก AI มีปัญหา',
            errorReason: err?.message || 'เกิดข้อผิดพลาดระหว่างการวิเคราะห์ด้วย AI',
          });
        }
      });

    return () => {
      isMounted = false;
    };
  }, [photoUri]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F2FBF6" />

      {/* Subtle cancel button top right */}
      <View style={styles.header}>
        <View style={{ flex: 1 }} />
        <TouchableOpacity style={styles.closeBtn} onPress={onCancel} activeOpacity={0.7}>
          <X size={20} color="#64748B" />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Cute Leaf Character with Magnifying Glass Illustration (Screen 3) */}
        <Animated.View
          style={[
            styles.leafCharacterWrapper,
            {
              transform: [{ scale: pulseAnim }],
            },
          ]}
        >
          <CuteLeafAnalyzingSvg size={196} />
        </Animated.View>

        {/* Text Section */}
        <Text style={styles.titleText}>กำลังวิเคราะห์ขยะ...</Text>
        <Text style={styles.subText}>โปรดรอสักครู่</Text>

        {/* Animated Progress Bar */}
        <View style={styles.progressBarTrack}>
          <Animated.View style={[styles.progressBarFill, { width: progressWidth }]} />
        </View>

        {/* Green Recycling Bin at bottom with rolling hills */}
        <View style={styles.bottomBinArea}>
          <View style={styles.greenBinWrap}>
            <ColoredBinSvg color="#16A34A" lidColor="#15803D" size={82} />
          </View>
          <View style={styles.hillsWrap}>
            <HillsFooterSvg width={440} height={115} />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F2FBF6',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 16 : 0,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    flexDirection: 'row',
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingBottom: 90,
  },
  leafCharacterWrapper: {
    marginBottom: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleText: {
    fontSize: 22,
    fontWeight: '900',
    color: '#111827',
    marginBottom: 6,
  },
  subText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
    marginBottom: 24,
  },
  progressBarTrack: {
    width: '78%',
    height: 12,
    backgroundColor: '#E2E8F0',
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#22C55E',
    borderRadius: 6,
  },
  bottomBinArea: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 170,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  greenBinWrap: {
    zIndex: 2,
    marginBottom: 16,
  },
  hillsWrap: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1,
  },
});
