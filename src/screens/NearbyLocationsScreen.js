import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  Platform,
  StatusBar,
  Alert,
} from 'react-native';
import { ChevronLeft, Navigation } from 'lucide-react-native';
import Svg, { Path, Circle, Rect, G } from 'react-native-svg';
import { ColoredBinSvg } from '../components/TrashScanIllustrations';

function MapPinSvg({ color = '#16A34A', size = 38 }) {
  return (
    <Svg width={size} height={size * 1.2} viewBox="0 0 40 48" fill="none">
      <Path
        d="M20 2C10.6 2 3 9.6 3 19C3 31.5 20 46 20 46C20 46 37 31.5 37 19C37 9.6 29.4 2 20 2Z"
        fill={color}
        stroke="#FFFFFF"
        strokeWidth="2.5"
      />
      <Circle cx="20" cy="19" r="7" fill="#FFFFFF" />
    </Svg>
  );
}

export default function NearbyLocationsScreen({ onBack }) {
  const [selectedLoc, setSelectedLoc] = useState({
    title: 'จุดรับขยะรีไซเคิล',
    distance: 'ห่างจากคุณ 850 ม.',
    hours: 'เปิด 06:00 - 20:00 น.',
    binColor: '#2563EB',
  });

  const locations = [
    {
      id: '1',
      title: 'จุดรับขยะรีไซเคิล',
      distance: 'ห่างจากคุณ 850 ม.',
      hours: 'เปิด 06:00 - 20:00 น.',
      color: '#2563EB',
      top: '28%',
      left: '18%',
    },
    {
      id: '2',
      title: 'จุดรับขยะอินทรีย์ชุมชน',
      distance: 'ห่างจากคุณ 420 ม.',
      hours: 'เปิด 07:00 - 19:00 น.',
      color: '#16A34A',
      top: '18%',
      left: '58%',
    },
    {
      id: '3',
      title: 'จุดคัดแยกขยะรีไซเคิลสีเขียว',
      distance: 'ห่างจากคุณ 610 ม.',
      hours: 'เปิด 06:00 - 20:00 น.',
      color: '#16A34A',
      top: '39%',
      left: '40%',
    },
    {
      id: '4',
      title: 'ศูนย์รับขยะอันตรายเขต',
      distance: 'ห่างจากคุณ 1.2 กม.',
      hours: 'เปิด 08:30 - 17:30 น.',
      color: '#EF4444',
      top: '36%',
      left: '74%',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header matching Screen 9 */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.7}>
          <ChevronLeft size={24} color="#111827" strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>จุดทิ้งขยะใกล้ฉัน</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Street Map Canvas matching Screen 9 */}
      <View style={styles.mapArea}>
        {/* Vector Street Map Background */}
        <Svg width="100%" height="100%" viewBox="0 0 380 620" preserveAspectRatio="xMidYMid slice">
          <Rect width="380" height="620" fill="#F1F5F2" />
          {/* Green Park Zones */}
          <Path d="M0 80L130 140L80 280L0 240Z" fill="#DCFCE7" />
          <Path d="M240 40L380 90V230L260 190Z" fill="#D1FAE5" />
          <Path d="M40 390L190 440L150 580L0 520Z" fill="#DCFCE7" />
          <Path d="M260 320L380 370V540L230 480Z" fill="#E2F2E8" />

          {/* Secondary White Streets */}
          <Path d="M-20 110L400 290" stroke="#FFFFFF" strokeWidth="14" />
          <Path d="M-20 310L400 130" stroke="#FFFFFF" strokeWidth="12" />
          <Path d="M90 -20L290 640" stroke="#FFFFFF" strokeWidth="14" />
          <Path d="M290 -20L110 640" stroke="#FFFFFF" strokeWidth="12" />

          {/* Yellow Main Highway */}
          <Path d="M-20 40L390 480" stroke="#FDE68A" strokeWidth="18" />
          <Path d="M-20 40L390 480" stroke="#FEF08A" strokeWidth="12" />
        </Svg>

        {/* User Blue Location Pulse Marker */}
        <View style={styles.userLocationWrap}>
          <View style={styles.userPulseOuter} />
          <View style={styles.userPulseInner} />
          <View style={styles.userDot} />
        </View>

        {/* Drop-off Pin Markers */}
        {locations.map((loc) => (
          <TouchableOpacity
            key={loc.id}
            style={[styles.mapMarker, { top: loc.top, left: loc.left }]}
            onPress={() =>
              setSelectedLoc({
                title: loc.title,
                distance: loc.distance,
                hours: loc.hours,
                binColor: loc.color,
              })
            }
            activeOpacity={0.85}
          >
            <MapPinSvg color={loc.color} size={38} />
          </TouchableOpacity>
        ))}

        {/* Top-Right Compass / Navigation FAB */}
        <TouchableOpacity
          style={styles.compassFab}
          onPress={() => Alert.alert('ตำแหน่งปัจจุบัน 📍', 'อัปเดตพิกัดของคุณเรียบร้อยแล้ว')}
          activeOpacity={0.8}
        >
          <Navigation size={19} color="#2563EB" fill="#2563EB" />
        </TouchableOpacity>

        {/* Selected Location Bottom Card matching Screen 9 */}
        <View style={styles.bottomCard}>
          <View style={styles.cardHeaderRow}>
            <View style={styles.binIconBox}>
              <ColoredBinSvg
                color={selectedLoc.binColor}
                lidColor={selectedLoc.binColor}
                size={46}
              />
            </View>
            <View style={styles.locationInfoCol}>
              <Text style={styles.locationTitle}>{selectedLoc.title}</Text>
              <Text style={styles.locationDistance}>{selectedLoc.distance}</Text>
              <Text style={styles.locationHours}>{selectedLoc.hours}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.directionBtn}
            onPress={() =>
              Alert.alert(
                'นำทางไปยังจุดทิ้งขยะ 🗺️',
                `${selectedLoc.title}\n(${selectedLoc.distance})`
              )
            }
            activeOpacity={0.85}
          >
            <Text style={styles.directionBtnText}>ดูเส้นทาง</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 16 : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    zIndex: 10,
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
  mapArea: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  userLocationWrap: {
    position: 'absolute',
    top: '51%',
    left: '46%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userPulseOuter: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: 'rgba(59, 130, 246, 0.16)',
  },
  userPulseInner: {
    position: 'absolute',
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(59, 130, 246, 0.28)',
  },
  userDot: {
    position: 'absolute',
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#2563EB',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  mapMarker: {
    position: 'absolute',
  },
  compassFab: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 4,
  },
  bottomCard: {
    position: 'absolute',
    bottom: 18,
    left: 18,
    right: 18,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 18,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 8,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  binIconBox: {
    width: 58,
    height: 58,
    borderRadius: 16,
    backgroundColor: '#F0F7FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  locationInfoCol: {
    flex: 1,
  },
  locationTitle: {
    fontSize: 16.5,
    fontWeight: '900',
    color: '#111827',
    marginBottom: 2,
  },
  locationDistance: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 2,
  },
  locationHours: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#6B7280',
  },
  directionBtn: {
    backgroundColor: '#22C55E',
    borderRadius: 22,
    paddingVertical: 13,
    alignItems: 'center',
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  directionBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});
