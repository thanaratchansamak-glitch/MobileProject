import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Platform,
  StatusBar,
  Image,
} from 'react-native';
import { Camera, User, ChevronRight } from 'lucide-react-native';
import Svg, { Path, Circle, G, Rect } from 'react-native-svg';
import {
  RecycleLogoSvg,
  ColoredBinSvg,
  HillsFooterSvg,
} from '../components/TrashScanIllustrations';

export default function HomeScreen({ onScanPress, onNavigateTab }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#EAFBF0" />

      {/* Decorative Bottom Hills Background with Leaves */}
      <View style={styles.bottomLandscape} pointerEvents="none">
        <HillsFooterSvg width={460} height={105} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Brand Header: TrashScan + Leaf + Profile Icon Button */}
        <View style={styles.brandHeader}>
          <View style={styles.brandLogoRow}>
            <RecycleLogoSvg size={32} />
            <Text style={styles.brandTitle}>TrashScan</Text>
            {/* Small soft green leaf next to TrashScan */}
            <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" style={{ marginLeft: -2 }}>
              <Path
                d="M19 4C19 4 21 12 15 17C9 22 4 17 4 12C4 7 11 4 19 4Z"
                fill="#86EFAC"
              />
              <Path
                d="M6 17C10 13 14 9 17 6"
                stroke="#22C55E"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </Svg>
          </View>

          <TouchableOpacity
            style={styles.profileTopBtn}
            onPress={() => onNavigateTab && onNavigateTab('profile')}
            activeOpacity={0.75}
          >
            <User size={21} color="#15803D" strokeWidth={2.4} fill="#15803D" />
          </TouchableOpacity>
        </View>

        {/* Greeting Section with Yellow Sparkle Rays */}
        <View style={styles.greetingSection}>
          <View style={styles.greetingTitleRow}>
            <Text style={styles.heroGreeting}>สวัสดีครับ!</Text>
            {/* 3 Yellow Sparkle Rays */}
            <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" style={styles.greetingSparkle}>
              <Path d="M4 12L10 6" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
              <Path d="M8 16L16 10" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
              <Path d="M10 20L19 16" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
            </Svg>
          </View>
          <View style={styles.subGreetingRow}>
            <Text style={styles.heroSub}>มาร่วมกันรักษาโลกไปด้วยกัน </Text>
            <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
              <Path d="M12 20V10" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" />
              <Path d="M12 13C12 8 6 7 4 11C6 15 10 15 12 13Z" fill="#22C55E" />
              <Path d="M12 10C12 5 18 4 20 8C18 12 14 12 12 10Z" fill="#4ADE80" />
            </Svg>
          </View>
        </View>

        {/* Cute Earth Holding Green Recycling Bin Hero Graphic */}
        <View style={styles.earthStage}>
          <View style={styles.earthImageCard}>
            <Image
              source={require('../../assets/earth-hero.jpg')}
              style={styles.earthHeroImage}
              resizeMode="contain"
            />
          </View>

          {/* Yellow Sparkle Rays above left of Scan Button */}
          <View style={styles.scanLeftRays} pointerEvents="none">
            <Svg width={30} height={30} viewBox="0 0 30 30" fill="none">
              <Path d="M16 6L12 16" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
              <Path d="M24 11L16 19" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
              <Path d="M8 12L6 18" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
            </Svg>
          </View>
        </View>

        {/* Big Pill Green Scan Button overlapping the Earth illustration base */}
        <TouchableOpacity
          style={styles.heroScanBtn}
          onPress={onScanPress}
          activeOpacity={0.88}
        >
          <View style={styles.cameraIconCircle}>
            <Camera size={24} color="#16A34A" strokeWidth={2.5} />
          </View>
          <View style={styles.scanBtnTextCol}>
            <Text style={styles.scanBtnTitle}>สแกนขยะ</Text>
            <Text style={styles.scanBtnSubtitle}>ด้วยกล้องของคุณ</Text>
          </View>
          <ChevronRight size={24} color="#FFFFFF" strokeWidth={2.6} />
        </TouchableOpacity>

        {/* Features Section: ฟีเจอร์เด่น | ดูทั้งหมด > */}
        <View style={styles.featuresSection}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>ฟีเจอร์เด่น</Text>
            <TouchableOpacity
              onPress={() => onNavigateTab && onNavigateTab('knowledge')}
              activeOpacity={0.7}
            >
              <Text style={styles.seeAllText}>ดูทั้งหมด &gt;</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.featuresRow}>
            {/* Feature Card 1: วิธีทิ้งขยะ (Blue Bin) */}
            <TouchableOpacity
              style={styles.featureCard}
              onPress={() => onNavigateTab && onNavigateTab('guide')}
              activeOpacity={0.82}
            >
              <View style={styles.featureIllustrationWrap}>
                <ColoredBinSvg color="#2563EB" lidColor="#1D4ED8" size={44} />
              </View>
              <Text style={styles.featureLabel}>วิธีทิ้งขยะ</Text>
              <View style={[styles.cardCornerArrow, { backgroundColor: '#EFF6FF' }]}>
                <ChevronRight size={13} color="#2563EB" strokeWidth={2.8} />
              </View>
            </TouchableOpacity>

            {/* Feature Card 2: อัปเดต/อัลบั้มรูปภาพขยะที่ถ่าย */}
            <TouchableOpacity
              style={styles.featureCard}
              onPress={() => onNavigateTab && onNavigateTab('album')}
              activeOpacity={0.82}
            >
              <View style={styles.featureIllustrationWrap}>
                <Svg width={48} height={48} viewBox="0 0 48 48" fill="none">
                  <Rect x="4" y="4" width="40" height="40" rx="12" fill="#FEF3C7" />
                  <Rect x="11" y="12" width="26" height="24" rx="4" fill="#F59E0B" />
                  <Circle cx="18" cy="19" r="2.5" fill="#FFFFFF" />
                  <Path
                    d="M13 32L19 25L24 30L28 26L35 32H13Z"
                    fill="#FFFFFF"
                  />
                </Svg>
              </View>
              <Text style={styles.featureLabel}>อัลบั้มรูปภาพ{'\n'}ขยะที่ถ่าย</Text>
              <View style={[styles.cardCornerArrow, { backgroundColor: '#ECFDF5' }]}>
                <ChevronRight size={13} color="#16A34A" strokeWidth={2.8} />
              </View>
            </TouchableOpacity>

            {/* Feature Card 3: ความรู้เรื่องขยะ (Knowledge Hub) */}
            <TouchableOpacity
              style={styles.featureCard}
              onPress={() => onNavigateTab && onNavigateTab('knowledge')}
              activeOpacity={0.82}
            >
              <View style={styles.featureIllustrationWrap}>
                <Svg width={48} height={48} viewBox="0 0 48 48" fill="none">
                  <Circle cx="24" cy="24" r="20" fill="#DCFCE7" />
                  <G transform="translate(10, 9)">
                    <Path
                      d="M24 4C24 4 27 16 19 22C11 28 4 22 4 15C4 8 13 4 24 4Z"
                      fill="#16A34A"
                    />
                    <Path
                      d="M6 24C12 18 17 12 22 6"
                      stroke="#86EFAC"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </G>
                </Svg>
              </View>
              <Text style={styles.featureLabel}>ความรู้{'\n'}เรื่องขยะ</Text>
              <View style={[styles.cardCornerArrow, { backgroundColor: '#ECFDF5' }]}>
                <ChevronRight size={13} color="#16A34A" strokeWidth={2.8} />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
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
    zIndex: 0,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 28,
  },
  brandHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  brandLogoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandTitle: {
    fontSize: 23,
    fontWeight: '900',
    color: '#16A34A',
    letterSpacing: -0.4,
  },
  profileTopBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  greetingSection: {
    marginBottom: 2,
  },
  greetingTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroGreeting: {
    fontSize: 23,
    fontWeight: '900',
    color: '#111827',
  },
  greetingSparkle: {
    marginLeft: 2,
    marginTop: -10,
  },
  subGreetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  heroSub: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#374151',
  },
  earthStage: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    marginBottom: -18,
    zIndex: 1,
    position: 'relative',
  },
  earthImageCard: {
    width: 238,
    height: 238,
    borderRadius: 119,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 4,
    borderWidth: 3,
    borderColor: '#DCFCE7',
  },
  earthHeroImage: {
    width: 234,
    height: 234,
  },
  scanLeftRays: {
    position: 'absolute',
    bottom: 12,
    left: 14,
    zIndex: 3,
  },
  heroScanBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#22C55E',
    width: '100%',
    paddingVertical: 15,
    paddingHorizontal: 18,
    borderRadius: 38,
    zIndex: 2,
    borderWidth: 3.5,
    borderColor: '#BBF7D0',
    shadowColor: '#15803D',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
    marginBottom: 22,
  },
  cameraIconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  scanBtnTextCol: {
    flex: 1,
  },
  scanBtnTitle: {
    color: '#FFFFFF',
    fontSize: 18.5,
    fontWeight: '900',
    letterSpacing: -0.2,
  },
  scanBtnSubtitle: {
    color: '#ECFDF5',
    fontSize: 12.5,
    fontWeight: '700',
    marginTop: 1,
  },
  featuresSection: {
    marginTop: 0,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#111827',
  },
  seeAllText: {
    fontSize: 13,
    color: '#0F766E',
    fontWeight: '800',
  },
  featuresRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  featureCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    paddingTop: 14,
    paddingBottom: 22,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'flex-start',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    position: 'relative',
  },
  featureIllustrationWrap: {
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureLabel: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
    lineHeight: 15.5,
  },
  cardCornerArrow: {
    position: 'absolute',
    bottom: 7,
    right: 7,
    width: 19,
    height: 19,
    borderRadius: 9.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
