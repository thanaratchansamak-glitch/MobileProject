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
} from 'react-native';
import { ChevronLeft, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react-native';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { ColoredBinSvg } from '../components/TrashScanIllustrations';

const BIN_CATEGORIES = [
  {
    id: 'recyclable',
    title: 'ขยะรีไซเคิล',
    binName: 'ถังขยะสีน้ำเงิน',
    titleColor: '#1E40AF',
    subtitle: 'ขวดพลาสติก กระป๋อง\nกระดาษ แก้ว ฯลฯ',
    color: '#2563EB',
    lidColor: '#1D4ED8',
    bgColor: '#F0F7FF',
    borderColor: '#DBEAFE',
    examples: 'ขวดน้ำพลาสติกใส (PET), กระป๋องน้ำอัดลม, ลังกระดาษ, ขวดแก้ว, กล่องนม (ล้างสะอาด)',
    steps: [
      'เทน้ำหรือของเหลวที่ตกค้างออกให้หมด',
      'ล้างทำความสะอาดคราบอาหารหรือเครื่องดื่มเล็กน้อยและผึ่งให้แห้ง',
      'แกะฉลากหรือแยกฝาขวดออก และบีบอัดขวด/กล่องให้แบนเพื่อประหยัดพื้นที่',
      'รวบรวมทิ้งลงในถังขยะสีน้ำเงิน (ขยะรีไซเคิล) หรือส่งขายจุดรับซื้อ',
    ],
    caution: 'ห้ามทิ้งพลาสติกที่เปื้อนไขมันจัด หรือกระดาษชำระที่ใช้แล้วลงในถังรีไซเคิล',
  },
  {
    id: 'organic',
    title: 'ขยะอินทรีย์',
    binName: 'ถังขยะสีเขียว',
    titleColor: '#166534',
    subtitle: 'เศษอาหาร เปลือกผลไม้\nใบไม้ เศษผัก',
    color: '#16A34A',
    lidColor: '#15803D',
    bgColor: '#F0FDF4',
    borderColor: '#DCFCE7',
    examples: 'เศษอาหารเหลือทิ้ง, เปลือกผลไม้, เศษผัก, กากกาแฟ, ใบไม้แห้ง, กิ่งไม้เล็กๆ',
    steps: [
      'คัดแยกถุงพลาสติก ไม้จิ้มฟัน ทิชชู่ หรือภาชนะบรรจุออกจากเศษอาหาร',
      'เทน้ำแกงหรือของเหลวออกให้สะเด็ดน้ำ เพื่อลดกลิ่นเหม็นและการเน่าเสีย',
      'ใส่ถุงสำหรับขยะย่อยสลายได้ หรือเทลงถังหมักปุ๋ยอินทรีย์',
      'ทิ้งลงในถังขยะสีเขียว (ขยะอินทรีย์/ขยะเปียก) และปิดฝาให้มิดชิด',
    ],
    caution: 'ระวังอย่าให้มีพลาสติกหรือโฟมปะปน เพราะจะทำให้ไม่สามารถนำไปทำปุ๋ยหมักได้',
  },
  {
    id: 'hazardous',
    title: 'ขยะอันตราย',
    binName: 'ถังขยะสีแดง',
    titleColor: '#991B1B',
    subtitle: 'แบตเตอรี่ หลอดไฟ\nกระป๋องสเปรย์ สารเคมี',
    color: '#DC2626',
    lidColor: '#B91C1C',
    bgColor: '#FEF2F2',
    borderColor: '#FEE2E2',
    examples: 'ถ่านไฟฉาย, แบตเตอรี่มือถือ, หลอดไฟฟลูออเรสเซนต์, กระป๋องสเปรย์, ขวดยาหมดอายุ',
    steps: [
      'ห้ามทุบ แกะ หรือเผาขยะอันตรายโดยเด็ดขาดเพื่อป้องกันสารเคมีรั่วไหล',
      'หากเป็นหลอดไฟหรือของมีคม ให้ห่อด้วยกระดาษหนังสือพิมพ์หรือใส่กล่องกันแตก',
      'แยกใส่ถุงมิดชิดและเขียนป้ายกำกับหน้าถุงว่า "ขยะอันตราย"',
      'นำไปทิ้งในถังขยะสีแดง หรือจุดรับขยะอันตรายตามห้างสรรพสินค้า/สำนักงานเขต',
    ],
    caution: 'ห้ามทิ้งปนกับขยะทั่วไปหรือขยะรีไซเคิล เพราะสารตะกั่วและปรอทอาจปนเปื้อนสิ่งแวดล้อม',
  },
  {
    id: 'general',
    title: 'ขยะทั่วไป',
    binName: 'ถังขยะสีเหลือง',
    titleColor: '#854D0E',
    subtitle: 'ซองขนม ถุงพลาสติกเปื้อน\nโฟม ทิชชู่ ฯลฯ',
    color: '#EAB308',
    lidColor: '#CA8A04',
    bgColor: '#FEFCE8',
    borderColor: '#FEF08A',
    examples: 'ซองขนมขบเคี้ยว, ถุงพลาสติกเปื้อนอาหาร, กล่องโฟม, กระดาษทิชชู่ใช้แล้ว, ซองบะหมี่',
    steps: [
      'เคาะเศษอาหารที่ติดค้างอยู่ออกทิ้งลงถังขยะอินทรีย์ก่อน',
      'ม้วนหรือพับซองพลาสติกและกล่องโฟมให้มีขนาดกะทัดรัด',
      'รวบรวมใส่ถุงขยะและมัดปากถุงให้แน่นหนาป้องกันขยะปลิว',
      'นำไปทิ้งลงในถังขยะทั่วไป (ถังสีเหลืองหรือสีฟ้า)',
    ],
    caution: 'ขยะประเภทนี้ย่อยสลายยากและรีไซเคิลไม่ได้ ควรลดการใช้ตั้งแต่ต้นทาง',
  },
  {
    id: 'special_larb',
    title: 'ขยะชนิดพิเศษคือลาบ 🍲',
    binName: 'วัตถุลาบ (ห้ามทิ้งลงถัง!)',
    titleColor: '#6B21A8',
    subtitle: 'ตรวจพบหน้าคน = วัตถุลาบ\nขยะชนิดพิเศษคือลาบ',
    color: '#9333EA',
    lidColor: '#7E22CE',
    bgColor: '#FAF5FF',
    borderColor: '#E9D5FF',
    examples: 'ใบหน้าคนหล่อคนสวย, เซลฟี่เพื่อนรัก, วัตถุลาบอันประเสริฐ',
    steps: [
      'ยิ้มรับความโชคดี เพราะนี่คือ "วัตถุลาบ" ขยะชนิดพิเศษคือลาบ!',
      'ห้ามนำไปทิ้งลงถังขยะเด็ดขาด ให้พากันไปกินลาบหมูน้ำตกข้าวเหนียวร้อนๆ แทน',
      'แคปหน้าจอส่งให้เจ้าตัวดูได้เลยว่า AI ยืนยันแล้วว่าเป็นลาบแท้ 100%',
    ],
    caution: 'ข้อควรระวัง: วัตถุลาบนี้มีค่าเกินกว่าจะทิ้งลงถังขยะทั่วไป โปรดดูแลรักษาอย่างดี!',
  },
];

export default function DisposalGuideScreen({
  item,
  initialTab = 'type',
  onBack,
  onCompleteGuide,
}) {
  const getItemCategory = () => {
    if (item && item.category) {
      const cat = item.category.toLowerCase();
      const found = BIN_CATEGORIES.find((b) => b.id === cat);
      if (found) return found.id;
    }
    return 'recyclable';
  };

  // If item is provided (e.g. from scan result), directly open 'method' tab for its category
  const [activeTab, setActiveTab] = useState(item ? 'method' : initialTab);
  const [selectedBinId, setSelectedBinId] = useState(getItemCategory);

  // Sync with scanned item category when opened or changed
  useEffect(() => {
    if (item && item.category) {
      const cat = item.category.toLowerCase();
      const found = BIN_CATEGORIES.find((b) => b.id === cat);
      if (found) {
        setSelectedBinId(found.id);
        setActiveTab('method');
      }
    }
  }, [item]);

  const currentBin =
    BIN_CATEGORIES.find((b) => b.id === selectedBinId) || BIN_CATEGORIES[0];

  const isCurrentItemMatch =
    Boolean(item && item.category && item.category.toLowerCase() === currentBin.id);

  // Extract display steps: prioritizes the scanned item's specific instructions, falls back to bin steps
  const displaySteps = (() => {
    if (isCurrentItemMatch) {
      if (Array.isArray(item.instructions) && item.instructions.length > 0) {
        return item.instructions;
      }
      if (Array.isArray(item.beforeSteps) && item.beforeSteps.length > 0) {
        return item.beforeSteps.map((s) => s.desc || s.title || s);
      }
    }
    return currentBin.steps;
  })();

  const handleSelectBinCategory = (binId) => {
    setSelectedBinId(binId);
    setActiveTab('method');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4FBF7" />

      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={onBack} activeOpacity={0.7}>
          <ChevronLeft size={24} color="#111827" strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {isCurrentItemMatch
            ? `วิธีทิ้ง${item.nameTh || currentBin.title}`
            : activeTab === 'method'
            ? `วิธีทิ้ง${currentBin.title}`
            : 'คู่มือการทิ้งขยะ'}
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Segmented Filter Pills: ประเภทขยะ | วิธีการทิ้ง */}
        <View style={styles.segmentedTrack}>
          <TouchableOpacity
            style={[styles.pillBtn, activeTab === 'type' && styles.pillBtnActive]}
            onPress={() => setActiveTab('type')}
            activeOpacity={0.85}
          >
            <Text style={[styles.pillText, activeTab === 'type' && styles.pillTextActive]}>
              ประเภทขยะ
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.pillBtn, activeTab === 'method' && styles.pillBtnActive]}
            onPress={() => setActiveTab('method')}
            activeOpacity={0.85}
          >
            <Text style={[styles.pillText, activeTab === 'method' && styles.pillTextActive]}>
              วิธีการทิ้ง
            </Text>
          </TouchableOpacity>
        </View>

        {/* Tab 1: 'ประเภทขยะ' - Tapping any bin opens its specific disposal method */}
        {activeTab === 'type' && (
          <View style={styles.binsList}>
            {BIN_CATEGORIES.map((bin) => (
              <TouchableOpacity
                key={bin.id}
                style={[
                  styles.binCard,
                  { backgroundColor: bin.bgColor, borderColor: bin.borderColor },
                ]}
                onPress={() => handleSelectBinCategory(bin.id)}
                activeOpacity={0.82}
              >
                <View style={styles.binSvgBox}>
                  <ColoredBinSvg color={bin.color} lidColor={bin.lidColor} size={50} />
                </View>

                <View style={styles.binInfoCol}>
                  <Text style={[styles.binTitle, { color: bin.titleColor }]}>{bin.title}</Text>
                  <Text style={styles.binSub}>{bin.subtitle}</Text>
                </View>

                <ChevronRight size={18} color="#94A3B8" />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Tab 2: 'วิธีการทิ้ง' - Linked dynamically to the selected waste category */}
        {activeTab === 'method' && (
          <View>
            {/* Selected Category Method Card */}
            <View style={styles.methodStepsCard}>
              {/* Header with Bin Illustration */}
              <View
                style={[
                  styles.selectedBinBanner,
                  {
                    backgroundColor: currentBin.bgColor,
                    borderColor: currentBin.borderColor,
                  },
                ]}
              >
                <ColoredBinSvg
                  color={currentBin.color}
                  lidColor={currentBin.lidColor}
                  size={52}
                />
                <View style={{ flex: 1, marginLeft: 14 }}>
                  <Text style={[styles.selectedBinTitle, { color: currentBin.titleColor }]}>
                    วิธีทิ้ง{currentBin.title}
                  </Text>
                  <Text style={styles.selectedBinSub}>{currentBin.binName}</Text>
                </View>
              </View>

              {/* Scanned Item Banner (highlighted when coming from Scan Result) */}
              {isCurrentItemMatch && (
                <View
                  style={[
                    styles.scannedItemHighlight,
                    {
                      backgroundColor: currentBin.bgColor,
                      borderColor: currentBin.borderColor,
                    },
                  ]}
                >
                  <View style={styles.scannedItemHeaderRow}>
                    <Text style={styles.scannedItemEmoji}>{item.imageEmoji || '✨'}</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.scannedItemLabel}>ขยะที่คุณเพิ่งสแกน:</Text>
                      <Text style={styles.scannedItemName}>
                        {item.nameTh || item.name}
                        {item.name ? ` (${item.name})` : ''}
                      </Text>
                    </View>
                  </View>
                  {item.recyclableReason ? (
                    <Text style={styles.scannedItemReasonText}>
                      💡 {item.recyclableReason}
                    </Text>
                  ) : null}
                </View>
              )}

              {/* Examples Box */}
              {!isCurrentItemMatch && (
                <View style={styles.examplesBox}>
                  <Text style={styles.examplesLabel}>ตัวอย่างขยะในหมวดนี้:</Text>
                  <Text style={styles.examplesText}>{currentBin.examples}</Text>
                </View>
              )}

              {/* Step-by-Step Disposal Instructions */}
              <Text style={styles.stepsHeading}>
                {isCurrentItemMatch
                  ? `ขั้นตอนการจัดการ ${item.nameTh || currentBin.title}:`
                  : 'ขั้นตอนการจัดการก่อนทิ้ง:'}
              </Text>
              {displaySteps.map((step, idx) => (
                <View key={idx} style={styles.stepRow}>
                  <View
                    style={[
                      styles.stepNumCircle,
                      { backgroundColor: currentBin.bgColor },
                    ]}
                  >
                    <Text style={[styles.stepNumText, { color: currentBin.titleColor }]}>
                      {idx + 1}
                    </Text>
                  </View>
                  <Text style={styles.stepDescText}>{step}</Text>
                </View>
              ))}

              {/* Caution Note */}
              <View style={styles.cautionBox}>
                <AlertCircle size={16} color="#DC2626" style={{ marginTop: 2 }} />
                <Text style={styles.cautionText}>{currentBin.caution}</Text>
              </View>

              {/* Back to all categories button or Complete button */}
              <View style={styles.methodButtonsCol}>
                {onCompleteGuide && item ? (
                  <TouchableOpacity
                    style={styles.completeBtn}
                    onPress={() => onCompleteGuide(item)}
                    activeOpacity={0.85}
                  >
                    <CheckCircle2 size={18} color="#FFFFFF" />
                    <Text style={styles.completeBtnText}>บันทึกการแยกขยะชิ้นนี้</Text>
                  </TouchableOpacity>
                ) : null}

                <TouchableOpacity
                  style={styles.backToTypesBtn}
                  onPress={() => setActiveTab('type')}
                  activeOpacity={0.75}
                >
                  <Text style={styles.backToTypesText}>ดูประเภทขยะทั้งหมด</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {/* Bottom Tip Card: ทริคเล็กๆ 💡 */}
        <View style={styles.tipCard}>
          <View style={styles.tipIconWrap}>
            <Svg width={42} height={42} viewBox="0 0 48 48" fill="none">
              <Path d="M24 4V8" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
              <Path d="M8 20H12" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
              <Path d="M36 20H40" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
              <Path d="M12 9L15 12" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
              <Path d="M36 9L33 12" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
              <Circle cx="24" cy="21" r="10" fill="#FBBF24" />
              <Path d="M24 27V19" stroke="#15803D" strokeWidth="2" strokeLinecap="round" />
              <Path d="M24 21C24 17 28 17 28 20C27 22 24 21 24 21Z" fill="#16A34A" />
              <Rect x="20" y="30" width="8" height="5" rx="2" fill="#94A3B8" />
            </Svg>
          </View>
          <View style={styles.tipTextCol}>
            <Text style={styles.tipHeading}>ทริคเล็กๆ</Text>
            <Text style={styles.tipBody}>
              ล้างขวดและแยกขยะก่อนทิ้ง{'\n'}ช่วยให้รีไซเคิลได้ดียิ่งขึ้น!
            </Text>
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
  iconBtn: {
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
    paddingBottom: 34,
  },
  segmentedTrack: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    borderRadius: 26,
    padding: 4,
    marginBottom: 14,
  },
  pillBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillBtnActive: {
    backgroundColor: '#22C55E',
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  pillText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#475569',
  },
  pillTextActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  binsList: {
    gap: 12,
    marginBottom: 16,
  },
  binCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  binSvgBox: {
    marginRight: 16,
  },
  binInfoCol: {
    flex: 1,
  },
  binTitle: {
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 3,
  },
  binSub: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4B5563',
    lineHeight: 18,
  },
  categorySwitchRow: {
    flexDirection: 'row',
    gap: 8,
    paddingBottom: 12,
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  catDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  catChipText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
  },
  methodStepsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
  },
  selectedBinBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 14,
  },
  selectedBinTitle: {
    fontSize: 17,
    fontWeight: '900',
    marginBottom: 2,
  },
  selectedBinSub: {
    fontSize: 13,
    fontWeight: '700',
    color: '#4B5563',
  },
  scannedItemHighlight: {
    padding: 13,
    borderRadius: 16,
    borderWidth: 1.5,
    marginBottom: 14,
  },
  scannedItemHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  scannedItemEmoji: {
    fontSize: 28,
  },
  scannedItemLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4B5563',
    marginBottom: 1,
  },
  scannedItemName: {
    fontSize: 16,
    fontWeight: '900',
    color: '#111827',
  },
  scannedItemReasonText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#374151',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.06)',
    lineHeight: 18,
  },
  examplesBox: {
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    marginBottom: 14,
  },
  examplesLabel: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#1F2937',
    marginBottom: 3,
  },
  examplesText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#4B5563',
    lineHeight: 18,
  },
  stepsHeading: {
    fontSize: 14.5,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 10,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 11,
  },
  stepNumCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepNumText: {
    fontSize: 12,
    fontWeight: '900',
  },
  stepDescText: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '600',
    color: '#374151',
    lineHeight: 20,
  },
  cautionBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: '#FEF2F2',
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#FEE2E2',
    marginTop: 4,
    marginBottom: 14,
  },
  cautionText: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '700',
    color: '#991B1B',
    lineHeight: 18,
  },
  methodButtonsCol: {
    gap: 8,
  },
  completeBtn: {
    backgroundColor: '#22C55E',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 24,
    gap: 8,
  },
  completeBtnText: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '800',
  },
  backToTypesBtn: {
    paddingVertical: 11,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
  },
  backToTypesText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#475569',
  },
  tipCard: {
    backgroundColor: '#ECFDF5',
    borderRadius: 22,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  tipIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipTextCol: {
    flex: 1,
  },
  tipHeading: {
    fontSize: 15,
    fontWeight: '900',
    color: '#14532D',
    marginBottom: 2,
  },
  tipBody: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#166534',
    lineHeight: 18,
  },
});
