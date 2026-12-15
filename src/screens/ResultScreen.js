import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  Image,
  ScrollView,
  Platform,
  StatusBar,
} from 'react-native';
import { ChevronLeft, ChevronRight, RefreshCw, AlertTriangle } from 'lucide-react-native';
import Svg, { Path } from 'react-native-svg';
import { WASTE_ITEMS } from '../data/wasteDatabase';
import {
  ColoredBinSvg,
  PlasticBottleVisualSvg,
} from '../components/TrashScanIllustrations';

export default function ResultScreen({
  item,
  capturedPhoto,
  onViewGuide,
  onBack,
  onRescan,
}) {
  // If AI encountered an error, show explicit Error UI and state that photo was NOT saved
  if (!item || item.isError) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="#F4FBF7" />

        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.7}>
            <ChevronLeft size={24} color="#111827" strokeWidth={2.5} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>ผลการวิเคราะห์</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.mainResultCard}>
            <View style={styles.errorIconCircle}>
              <AlertTriangle size={44} color="#DC2626" strokeWidth={2.4} />
            </View>

            <Text style={styles.errorTitleText}>
              {item?.errorTitle || 'ไม่สามารถเก็บข้อมูลนี้ได้ เนื่องจาก AI ไม่ทำงาน'}
            </Text>

            <View style={styles.errorNotSavedBadge}>
              <Text style={styles.errorNotSavedBadgeText}>
                ⚠️ ระบบไม่ได้บันทึกรูปภาพและข้อมูลนี้ลงในแอปหรือเครื่อง
              </Text>
            </View>

            <View style={styles.errorReasonBox}>
              <Text style={styles.errorReasonHeading}>สาเหตุที่ AI มีปัญหา:</Text>
              <Text style={styles.errorReasonDetail}>
                {item?.errorReason ||
                  'ระบบ AI ขัดข้องชั่วคราว หรือการเชื่อมต่ออินเทอร์เน็ตมีปัญหา ทำให้ไม่สามารถวิเคราะห์วัตถุในภาพได้'}
              </Text>
            </View>

            <View style={styles.actionButtonsArea}>
              <TouchableOpacity
                style={styles.primaryGuideBtn}
                onPress={onRescan || onBack}
                activeOpacity={0.85}
              >
                <RefreshCw size={18} color="#FFFFFF" strokeWidth={2.4} />
                <Text style={styles.primaryGuideText}>ลองสแกนใหม่อีกครั้ง</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryScanBtn}
                onPress={onBack}
                activeOpacity={0.75}
              >
                <Text style={styles.secondaryScanText}>กลับสู่หน้าหลัก</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  const currentItem = item;
  const catKey = (currentItem.category || 'RECYCLABLE').toUpperCase();

  // Determine bin color styling matching Screen 4
  let binColor = '#2563EB';
  let binLidColor = '#1D4ED8';
  let binTitleText = 'ถังขยะสีน้ำเงิน';
  let binTitleColor = '#1D4ED8';
  let binCategoryPillText = 'ขยะรีไซเคิล';
  let binCategoryPillBg = '#DBEAFE';
  let binCategoryPillColor = '#1E40AF';
  let topBadgeBg = '#22C55E';

  if (catKey === 'ORGANIC') {
    binColor = '#16A34A';
    binLidColor = '#15803D';
    binTitleText = 'ถังขยะสีเขียว';
    binTitleColor = '#15803D';
    binCategoryPillText = 'ขยะอินทรีย์';
    binCategoryPillBg = '#DCFCE7';
    binCategoryPillColor = '#166534';
    topBadgeBg = '#16A34A';
  } else if (catKey === 'HAZARDOUS') {
    binColor = '#DC2626';
    binLidColor = '#B91C1C';
    binTitleText = 'ถังขยะสีแดง';
    binTitleColor = '#B91C1C';
    binCategoryPillText = 'ขยะอันตราย';
    binCategoryPillBg = '#FEE2E2';
    binCategoryPillColor = '#991B1B';
    topBadgeBg = '#EF4444';
  } else if (catKey === 'GENERAL') {
    binColor = '#EAB308';
    binLidColor = '#CA8A04';
    binTitleText = 'ถังขยะสีเหลือง';
    binTitleColor = '#A16207';
    binCategoryPillText = 'ขยะทั่วไป';
    binCategoryPillBg = '#FEF9C3';
    binCategoryPillColor = '#854D0E';
    topBadgeBg = '#EAB308';
  } else if (catKey === 'SPECIAL_LARB') {
    binColor = '#9333EA';
    binLidColor = '#7E22CE';
    binTitleText = 'วัตถุลาบ (ห้ามทิ้งลงถัง!)';
    binTitleColor = '#7E22CE';
    binCategoryPillText = 'ขยะชนิดพิเศษคือลาบ 🍲';
    binCategoryPillBg = '#F3E8FF';
    binCategoryPillColor = '#6B21A8';
    topBadgeBg = '#9333EA';
  }

  const thaiName = currentItem.nameTh || 'ขวดพลาสติก';
  const engName = currentItem.name || 'Plastic Bottle';

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4FBF7" />

      {/* Top Header matching Screen 4 */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.7}>
          <ChevronLeft size={24} color="#111827" strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>ผลการวิเคราะห์</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Main White Card Container */}
        <View style={styles.mainResultCard}>
          {/* Waste Image Preview with Top-Right Pill & Sparkle Circle */}
          <View style={styles.imageCard}>
            {capturedPhoto ? (
              <Image source={{ uri: capturedPhoto }} style={styles.previewImage} resizeMode="cover" />
            ) : (
              <View style={styles.imageFallback}>
                <PlasticBottleVisualSvg size={115} />
              </View>
            )}

            {/* Top-Right Green Badge: ขยะรีไซเคิล */}
            <View style={[styles.badgeWrap, { backgroundColor: topBadgeBg }]}>
              <Text style={styles.badgeText}>{binCategoryPillText}</Text>
            </View>

            {/* White Circle with 4-point Green Star right below badge */}
            <View style={styles.sparkleCircle}>
              <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
                  fill="#22C55E"
                />
              </Svg>
            </View>
          </View>

          {/* 2-Line Waste Title: ขวดพลาสติก / (Plastic Bottle) */}
          <View style={styles.titleSection}>
            <Text style={styles.itemTitleTh}>{thaiName}</Text>
            <Text style={styles.itemTitleEn}>({engName})</Text>
          </View>

          <View style={styles.divider} />

          {/* Target Bin Section: ควรทิ้งลงถังสี */}
          <Text style={styles.sectionHeading}>ควรทิ้งลงถังสี</Text>

          <View style={styles.binRecommendCard}>
            <View style={styles.binSvgWrapper}>
              <ColoredBinSvg color={binColor} lidColor={binLidColor} size={58} />
            </View>

            <View style={styles.binInfoCol}>
              <Text style={[styles.binNameText, { color: binTitleColor }]}>
                {binTitleText}
              </Text>
              <View style={[styles.binSubPill, { backgroundColor: binCategoryPillBg }]}>
                <Text style={[styles.binSubPillText, { color: binCategoryPillColor }]}>
                  {binCategoryPillText}
                </Text>
              </View>
            </View>
          </View>

          {/* Reason Box: + เหตุผล */}
          <TouchableOpacity
            style={styles.reasonCard}
            onPress={() => onViewGuide && onViewGuide(currentItem)}
            activeOpacity={0.8}
          >
            <View style={styles.reasonTextCol}>
              <View style={styles.reasonHeaderRow}>
                <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
                    fill="#16A34A"
                  />
                </Svg>
                <Text style={styles.reasonHeader}>เหตุผล</Text>
              </View>
              <Text style={styles.reasonBody}>
                {currentItem.recyclableReason ||
                  'เป็นขยะพลาสติกที่สามารถนำกลับมารีไซเคิลได้'}
              </Text>
            </View>
            <ChevronRight size={18} color="#9CA3AF" />
          </TouchableOpacity>

          {/* Action Buttons */}
          <View style={styles.actionButtonsArea}>
            <TouchableOpacity
              style={styles.primaryGuideBtn}
              onPress={() => onViewGuide && onViewGuide(currentItem)}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryGuideText}>ดูวิธีการทิ้งเพิ่มเติม</Text>
              <ChevronRight size={18} color="#FFFFFF" strokeWidth={2.5} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryScanBtn}
              onPress={onRescan || onBack}
              activeOpacity={0.75}
            >
              <RefreshCw size={16} color="#15803D" strokeWidth={2.3} />
              <Text style={styles.secondaryScanText}>สแกนอีกครั้ง</Text>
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
    backgroundColor: '#F4FBF7',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 16 : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 18,
    paddingTop: 4,
    paddingBottom: 34,
  },
  mainResultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 16,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  imageCard: {
    width: '100%',
    height: 195,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#E2E8F0',
    position: 'relative',
    marginBottom: 14,
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  imageFallback: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1F5F9',
  },
  badgeWrap: {
    position: 'absolute',
    top: 12,
    right: 12,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '800',
  },
  sparkleCircle: {
    position: 'absolute',
    top: 50,
    right: 16,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  titleSection: {
    alignItems: 'center',
    marginBottom: 12,
  },
  itemTitleTh: {
    fontSize: 22,
    fontWeight: '900',
    color: '#111827',
    textAlign: 'center',
  },
  itemTitleEn: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginBottom: 12,
  },
  sectionHeading: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1F2937',
    marginBottom: 10,
    textAlign: 'center',
  },
  binRecommendCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F7FF',
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#DBEAFE',
    marginBottom: 12,
  },
  binSvgWrapper: {
    marginRight: 16,
  },
  binInfoCol: {
    flex: 1,
    alignItems: 'flex-start',
  },
  binNameText: {
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 6,
  },
  binSubPill: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 14,
  },
  binSubPillText: {
    fontSize: 13,
    fontWeight: '800',
  },
  reasonCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
  },
  reasonTextCol: {
    flex: 1,
  },
  reasonHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  reasonHeader: {
    fontSize: 13,
    fontWeight: '800',
    color: '#111827',
  },
  reasonBody: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    lineHeight: 19,
  },
  actionButtonsArea: {
    gap: 10,
  },
  primaryGuideBtn: {
    backgroundColor: '#22C55E',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 26,
    gap: 6,
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryGuideText: {
    color: '#FFFFFF',
    fontSize: 15.5,
    fontWeight: '800',
  },
  secondaryScanBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 26,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    gap: 8,
  },
  secondaryScanText: {
    color: '#1F2937',
    fontSize: 14.5,
    fontWeight: '800',
  },
  errorIconCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#FEF2F2',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#FECACA',
  },
  errorTitleText: {
    fontSize: 19,
    fontWeight: '900',
    color: '#991B1B',
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  errorNotSavedBadge: {
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FDE68A',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 14,
    marginBottom: 16,
    alignItems: 'center',
  },
  errorNotSavedBadgeText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#92400E',
    textAlign: 'center',
  },
  errorReasonBox: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 16,
    padding: 16,
    marginBottom: 22,
  },
  errorReasonHeading: {
    fontSize: 14,
    fontWeight: '900',
    color: '#991B1B',
    marginBottom: 6,
  },
  errorReasonDetail: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#7F1D1D',
    lineHeight: 20,
  },
});
