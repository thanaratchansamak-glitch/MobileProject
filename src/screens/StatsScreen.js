import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Platform,
  StatusBar,
} from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import Svg, { Circle, Path, G } from 'react-native-svg';
import { SproutSoilSvg, HillsFooterSvg } from '../components/TrashScanIllustrations';

export default function StatsScreen({ stats, onBack }) {
  const sortedKgVal = stats?.sortedKg || 12.5;

  const categories = [
    { label: 'รีไซเคิล', percent: '45%', color: '#2563EB' },
    { label: 'อินทรีย์', percent: '35%', color: '#22C55E' },
    { label: 'ทั่วไป', percent: '15%', color: '#F59E0B' },
    { label: 'อันตราย', percent: '5%', color: '#EF4444' },
  ];

  // SVG Donut parameters
  const size = 114;
  const strokeWidth = 18;
  const center = size / 2;
  const radius = center - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;

  // Segments: 45%, 35%, 15%, 5%
  const seg1 = circumference * 0.45;
  const seg2 = circumference * 0.35;
  const seg3 = circumference * 0.15;
  const seg4 = circumference * 0.05;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4FBF7" />

      <View style={styles.bottomLandscape} pointerEvents="none">
        <HillsFooterSvg width={450} height={100} />
      </View>

      {/* Header matching Screen 7: < สถิติของฉัน */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.7}>
          <ChevronLeft size={24} color="#111827" strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>สถิติของฉัน</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Big Circular Progress Impact Card (Screen 7 top) */}
        <View style={styles.circularHeroCard}>
          <View style={styles.ringWrapper}>
            <Svg width={206} height={206} viewBox="0 0 206 206">
              {/* Background Track */}
              <Circle
                cx="103"
                cy="103"
                r="88"
                stroke="#DCFCE7"
                strokeWidth="15"
                fill="#FFFFFF"
              />
              {/* Green Progress Arc (~80%) */}
              <Circle
                cx="103"
                cy="103"
                r="88"
                stroke="#4ADE80"
                strokeWidth="15"
                strokeDasharray={`${2 * Math.PI * 88 * 0.82} ${2 * Math.PI * 88}`}
                strokeLinecap="round"
                fill="none"
                transform="rotate(-90 103 103)"
              />
            </Svg>

            {/* Inner Text & Leaf Icon */}
            <View style={styles.ringCenterContent}>
              <Svg width={30} height={30} viewBox="0 0 28 28" fill="none">
                <Path
                  d="M22 4C22 4 24 15 17 20C10 25 4 19 4 13C4 7 12 4 22 4Z"
                  fill="#22C55E"
                />
                <Path
                  d="M8 20C12 16 16 11 20 6"
                  stroke="#DCFCE7"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </Svg>
              <Text style={styles.heroNumber}>{sortedKgVal} kg</Text>
              <Text style={styles.heroLabel}>ขยะที่ช่วยโลกได้</Text>
              <View style={styles.subLabelRow}>
                <Text style={styles.heroSubLabel}>ในเดือนนี้ </Text>
                <Text style={{ fontSize: 12 }}>🌱</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Breakdown Section: สถิติแยกประเภทขยะ */}
        <View style={styles.breakdownCard}>
          <Text style={styles.sectionTitle}>สถิติแยกประเภทขยะ</Text>

          <View style={styles.chartLegendRow}>
            {/* Multi-segment SVG Donut Chart */}
            <View style={styles.donutContainer}>
              <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                <G transform={`rotate(-90 ${center} ${center})`}>
                  {/* Blue 45% */}
                  <Circle
                    cx={center}
                    cy={center}
                    r={radius}
                    stroke="#2563EB"
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${seg1} ${circumference}`}
                    strokeDashoffset={0}
                    fill="none"
                  />
                  {/* Green 35% */}
                  <Circle
                    cx={center}
                    cy={center}
                    r={radius}
                    stroke="#22C55E"
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${seg2} ${circumference}`}
                    strokeDashoffset={-seg1}
                    fill="none"
                  />
                  {/* Yellow/Orange 15% */}
                  <Circle
                    cx={center}
                    cy={center}
                    r={radius}
                    stroke="#F59E0B"
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${seg3} ${circumference}`}
                    strokeDashoffset={-(seg1 + seg2)}
                    fill="none"
                  />
                  {/* Red 5% */}
                  <Circle
                    cx={center}
                    cy={center}
                    r={radius}
                    stroke="#EF4444"
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${seg4} ${circumference}`}
                    strokeDashoffset={-(seg1 + seg2 + seg3)}
                    fill="none"
                  />
                </G>
              </Svg>
            </View>

            {/* Legend Labels */}
            <View style={styles.legendCol}>
              {categories.map((cat, idx) => (
                <View key={idx} style={styles.legendItemRow}>
                  <View style={[styles.legendDot, { backgroundColor: cat.color }]} />
                  <Text style={styles.legendLabelText}>{cat.label}</Text>
                  <Text style={styles.legendPercentText}>{cat.percent}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Month-over-month comparison card: เทียบกับเดือนที่แล้ว ↑ +12% */}
        <View style={styles.growthCard}>
          <View style={styles.growthTextCol}>
            <Text style={styles.growthSub}>เทียบกับเดือนที่แล้ว</Text>
            <Text style={styles.growthValue}>↑ +12%</Text>
          </View>
          <View style={styles.sproutVisualBox}>
            <SproutSoilSvg width={94} height={76} />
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
    paddingTop: 6,
    paddingBottom: 40,
  },
  circularHeroCard: {
    alignItems: 'center',
    marginBottom: 20,
  },
  ringWrapper: {
    width: 206,
    height: 206,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  ringCenterContent: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroNumber: {
    fontSize: 29,
    fontWeight: '900',
    color: '#111827',
    marginTop: 4,
  },
  heroLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
    marginTop: 2,
  },
  subLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 1,
  },
  heroSubLabel: {
    fontSize: 12.5,
    color: '#4B5563',
    fontWeight: '700',
  },
  breakdownCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    marginBottom: 16,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 14,
  },
  chartLegendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  donutContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  legendCol: {
    gap: 10,
  },
  legendItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendDot: {
    width: 11,
    height: 11,
    borderRadius: 5.5,
  },
  legendLabelText: {
    fontSize: 13.5,
    color: '#1F2937',
    fontWeight: '700',
    width: 66,
  },
  legendPercentText: {
    fontSize: 13.5,
    color: '#111827',
    fontWeight: '900',
  },
  growthCard: {
    backgroundColor: '#EAFBF0',
    borderRadius: 24,
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  growthTextCol: {
    flex: 1,
  },
  growthSub: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '800',
    marginBottom: 6,
  },
  growthValue: {
    fontSize: 25,
    fontWeight: '900',
    color: '#15803D',
  },
  sproutVisualBox: {
    marginRight: -6,
    marginBottom: -10,
  },
});
