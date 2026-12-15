import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Platform,
  StatusBar,
  Modal,
} from 'react-native';
import {
  ChevronLeft,
  Search,
  ChevronRight,
  X,
  CheckCircle2,
  Recycle,
  DollarSign,
} from 'lucide-react-native';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { ColoredBinSvg, HillsFooterSvg } from '../components/TrashScanIllustrations';

const DICTIONARY_ITEMS = [
  {
    id: '1',
    name: 'ขวดน้ำพลาสติกใส (PET)',
    category: 'ขยะรีไซเคิล',
    binColor: '#2563EB',
    bgColor: '#EFF6FF',
    titleColor: '#1E40AF',
    symbolCode: 'PET 01',
    priceRange: '8 - 12 บาท/กก.',
    emoji: '🍾',
    howTo: 'เทน้ำออกให้หมด แกะฉลากพลาสติก และบีบขวดให้แบนก่อนทิ้งลงถังสีน้ำเงิน',
  },
  {
    id: '2',
    name: 'กระป๋องน้ำอัดลม (อลูมิเนียม)',
    category: 'ขยะรีไซเคิล',
    binColor: '#2563EB',
    bgColor: '#EFF6FF',
    titleColor: '#1E40AF',
    symbolCode: 'ALU 41',
    priceRange: '45 - 55 บาท/กก.',
    emoji: '🥫',
    howTo: 'เทของเหลวออก ล้างน้ำเปล่าเล็กน้อย และเหยียบให้แบนเพื่อประหยัดพื้นที่',
  },
  {
    id: '3',
    name: 'กล่องพัสดุ / ลังกระดาษ',
    category: 'ขยะรีไซเคิล',
    binColor: '#2563EB',
    bgColor: '#EFF6FF',
    titleColor: '#1E40AF',
    symbolCode: 'PAP 20',
    priceRange: '3 - 5 บาท/กก.',
    emoji: '📦',
    howTo: 'ลอกเทปกาวและสติกเกอร์ออก พับกล่องให้แบนและมัดรวมกัน อย่าให้เปียกน้ำ',
  },
  {
    id: '4',
    name: 'แก้วกาแฟพลาสติก / หลอด',
    category: 'ขยะทั่วไป / รีไซเคิล',
    binColor: '#EAB308',
    bgColor: '#FEFCE8',
    titleColor: '#854D0E',
    symbolCode: 'PP 05',
    priceRange: '3 - 5 บาท/กก.',
    emoji: '🥤',
    howTo: 'เทน้ำแข็งและน้ำออก ล้างคราบกาแฟ/ชานม หากเป็นแก้ว PP ล้างสะอาดสามารถรีไซเคิลได้ ส่วนหลอดทิ้งถังขยะทั่วไป',
  },
  {
    id: '5',
    name: 'กล่องนม / กล่องน้ำผลไม้ UHT',
    category: 'ขยะรีไซเคิล',
    binColor: '#2563EB',
    bgColor: '#EFF6FF',
    titleColor: '#1E40AF',
    symbolCode: 'C/PAP 84',
    priceRange: 'รับบริจาคทำหลังคาเขียว',
    emoji: '🧃',
    howTo: 'แกะหูกล่อง ตัดเปิดล้างน้ำให้สะอาด ผึ่งให้แห้ง และพับแบน',
  },
  {
    id: '6',
    name: 'ถ่านไฟฉาย / แบตเตอรี่เก่า',
    category: 'ขยะอันตราย',
    binColor: '#DC2626',
    bgColor: '#FEF2F2',
    titleColor: '#991B1B',
    symbolCode: 'HAZARD',
    priceRange: 'ห้ามทิ้งปนขยะปกติ',
    emoji: '🔋',
    howTo: 'ใส่ถุงแยกมิดชิด เขียนหน้าถุงว่า "ขยะอันตราย" แล้วนำไปทิ้งถังสีแดง',
  },
  {
    id: '7',
    name: 'หลอดไฟ / ขวดสเปรย์',
    category: 'ขยะอันตราย',
    binColor: '#DC2626',
    bgColor: '#FEF2F2',
    titleColor: '#991B1B',
    symbolCode: 'HAZARD',
    priceRange: 'ห้ามทุบหรือเจาะ',
    emoji: '💡',
    howTo: 'ห่อกระดาษหนังสือพิมพ์กันแตก แยกใส่ถุงเขียนว่า "หลอดไฟ" ทิ้งถังสีแดง',
  },
  {
    id: '8',
    name: 'เศษอาหาร / เปลือกผลไม้',
    category: 'ขยะอินทรีย์',
    binColor: '#16A34A',
    bgColor: '#F0FDF4',
    titleColor: '#166534',
    symbolCode: 'BIO',
    priceRange: 'ทำปุ๋ยหมักชีวภาพ',
    emoji: '🍌',
    howTo: 'กรองน้ำแกงออก แยกพลาสติก/ไม้จิ้มฟันออก แล้วทิ้งลงถังขยะสีเขียว',
  },
  {
    id: '9',
    name: 'ซองขนม / ถุงแกงเปื้อน',
    category: 'ขยะทั่วไป',
    binColor: '#EAB308',
    bgColor: '#FEFCE8',
    titleColor: '#854D0E',
    symbolCode: 'OTHER 07',
    priceRange: 'ส่งทำเชื้อเพลิงขยะ (RDF)',
    emoji: '🍟',
    howTo: 'เทเศษอาหารออกให้หมด ม้วนให้กะทัดรัด ทิ้งลงถังขยะทั่วไปสีเหลือง',
  },
];

const PLASTIC_CODES = [
  {
    code: '01',
    abbr: 'PET',
    name: 'พลาสติกใส (ขวดน้ำดื่ม/น้ำมันพืช)',
    recyclable: 'รีไซเคิลได้ 100% (ถังสีน้ำเงิน)',
    color: '#2563EB',
  },
  {
    code: '02',
    abbr: 'HDPE',
    name: 'พลาสติกขุ่นหนา (ขวดนม/ขวดแชมพู)',
    recyclable: 'รีไซเคิลได้ดีมาก (ถังสีน้ำเงิน)',
    color: '#2563EB',
  },
  {
    code: '03',
    abbr: 'PVC',
    name: 'พีวีซี (ท่อน้ำ/ฟิล์มห่ออาหาร)',
    recyclable: 'รีไซเคิลยาก (ควรทิ้งถังขยะทั่วไป)',
    color: '#D97706',
  },
  {
    code: '04',
    abbr: 'LDPE',
    name: 'พลาสติกยืดหยุ่น (ถุงเย็น/ฟิล์มหุ้มแพ็ค)',
    recyclable: 'รีไซเคิลได้ถ้าสะอาดและแห้ง',
    color: '#16A34A',
  },
  {
    code: '05',
    abbr: 'PP',
    name: 'พลาสติกทนความร้อน (กล่องอาหารเวฟ/แก้วน้ำ)',
    recyclable: 'รีไซเคิลได้ (ล้างคราบมันออกก่อน)',
    color: '#2563EB',
  },
  {
    code: '06',
    abbr: 'PS',
    name: 'โฟมใส่อาหาร / ช้อนส้อมพลาสติกเปราะ',
    recyclable: 'ไม่นิยมรีไซเคิล (ทิ้งถังขยะทั่วไป)',
    color: '#DC2626',
  },
  {
    code: '07',
    abbr: 'OTHER',
    name: 'พลาสติกผสมหลายชั้น (ซองขนม/ถุงเติม)',
    recyclable: 'ทิ้งถังขยะทั่วไป หรือส่งทำเชื้อเพลิง RDF',
    color: '#64748B',
  },
];

export default function WasteDictionaryScreen({ onBack }) {
  const [activeMode, setActiveMode] = useState('search'); // 'search' | 'symbols'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems = DICTIONARY_ITEMS.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.symbolCode.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4FBF7" />

      <View style={styles.bottomLandscape} pointerEvents="none">
        <HillsFooterSvg width={450} height={100} />
      </View>

      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.7}>
          <ChevronLeft size={24} color="#111827" strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>สารานุกรมแยกขยะ</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Mode Switcher Tabs */}
        <View style={styles.segmentedTrack}>
          <TouchableOpacity
            style={[styles.pillBtn, activeMode === 'search' && styles.pillBtnActive]}
            onPress={() => setActiveMode('search')}
            activeOpacity={0.85}
          >
            <Text style={[styles.pillText, activeMode === 'search' && styles.pillTextActive]}>
              ค้นหาขยะ & ราคา
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.pillBtn, activeMode === 'symbols' && styles.pillBtnActive]}
            onPress={() => setActiveMode('symbols')}
            activeOpacity={0.85}
          >
            <Text style={[styles.pillText, activeMode === 'symbols' && styles.pillTextActive]}>
              สัญลักษณ์พลาสติก 1-7
            </Text>
          </TouchableOpacity>
        </View>

        {activeMode === 'search' ? (
          <>
            {/* Search Box */}
            <View style={styles.searchBar}>
              <Search size={18} color="#64748B" />
              <TextInput
                style={styles.searchInput}
                placeholder="พิมพ์ชื่อขยะ เช่น ขวดน้ำ, กระป๋อง, ถ่านไฟฉาย..."
                placeholderTextColor="#94A3B8"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
              {searchQuery ? (
                <TouchableOpacity onPress={() => setSearchQuery('')}>
                  <X size={18} color="#94A3B8" />
                </TouchableOpacity>
              ) : null}
            </View>

            {/* Items List */}
            <View style={styles.listWrapper}>
              {filteredItems.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.itemCard}
                  onPress={() => setSelectedItem(item)}
                  activeOpacity={0.8}
                >
                  <View style={[styles.emojiBox, { backgroundColor: item.bgColor }]}>
                    <Text style={{ fontSize: 28 }}>{item.emoji}</Text>
                  </View>

                  <View style={styles.itemInfoCol}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <View style={styles.tagsRow}>
                      <View style={[styles.catBadge, { backgroundColor: item.bgColor }]}>
                        <Text style={[styles.catBadgeText, { color: item.titleColor }]}>
                          {item.category}
                        </Text>
                      </View>
                      <Text style={styles.priceTagText}>{item.priceRange}</Text>
                    </View>
                  </View>

                  <ChevronRight size={18} color="#94A3B8" />
                </TouchableOpacity>
              ))}
            </View>
          </>
        ) : (
          /* Plastic Resin Codes 1-7 Guide */
          <View style={styles.listWrapper}>
            <View style={styles.infoBanner}>
              <Text style={styles.infoBannerTitle}>
                ตัวเลขในสามเหลี่ยมใต้ขวดพลาสติก คืออะไร? ♻️
              </Text>
              <Text style={styles.infoBannerDesc}>
                ดูตัวเลข 1–7 ใต้ภาชนะเพื่อแยกพลาสติกให้ถูกประเภทและขายรีไซเคิลได้ราคาดี
              </Text>
            </View>

            {PLASTIC_CODES.map((p) => (
              <View key={p.code} style={styles.symbolCard}>
                <View style={[styles.triangleBadge, { borderColor: p.color }]}>
                  <Text style={[styles.triangleCode, { color: p.color }]}>{p.code}</Text>
                  <Text style={[styles.triangleAbbr, { color: p.color }]}>{p.abbr}</Text>
                </View>

                <View style={styles.symbolInfoCol}>
                  <Text style={styles.symbolTitle}>{p.name}</Text>
                  <Text style={[styles.symbolStatus, { color: p.color }]}>{p.recyclable}</Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Item Detail Modal */}
      <Modal visible={!!selectedItem} animationType="fade" transparent>
        <View style={styles.modalOverlay}>
          {selectedItem && (
            <View style={styles.modalCard}>
              <View style={styles.modalHeader}>
                <Text style={{ fontSize: 36 }}>{selectedItem.emoji}</Text>
                <TouchableOpacity onPress={() => setSelectedItem(null)}>
                  <X size={22} color="#64748B" />
                </TouchableOpacity>
              </View>

              <Text style={styles.modalTitle}>{selectedItem.name}</Text>

              <View style={styles.modalBinRow}>
                <ColoredBinSvg
                  color={selectedItem.binColor}
                  lidColor={selectedItem.binColor}
                  size={44}
                />
                <View style={{ marginLeft: 12, flex: 1 }}>
                  <Text style={[styles.modalCategory, { color: selectedItem.titleColor }]}>
                    {selectedItem.category}
                  </Text>
                  <Text style={styles.modalPrice}>
                    ราคารับซื้อ/จัดการ: {selectedItem.priceRange}
                  </Text>
                </View>
              </View>

              <View style={styles.howToBox}>
                <Text style={styles.howToLabel}>วิธีเตรียมก่อนทิ้ง:</Text>
                <Text style={styles.howToText}>{selectedItem.howTo}</Text>
              </View>

              <TouchableOpacity
                style={styles.closeModalBtn}
                onPress={() => setSelectedItem(null)}
              >
                <Text style={styles.closeModalBtnText}>เข้าใจแล้ว</Text>
              </TouchableOpacity>
            </View>
          )}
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
  },
  pillText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#475569',
  },
  pillTextActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 12 : 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
    fontWeight: '600',
  },
  listWrapper: {
    gap: 10,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 13,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  emojiBox: {
    width: 54,
    height: 54,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  itemInfoCol: {
    flex: 1,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 5,
  },
  tagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  catBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  catBadgeText: {
    fontSize: 11.5,
    fontWeight: '800',
  },
  priceTagText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#15803D',
  },
  infoBanner: {
    backgroundColor: '#DCFCE7',
    borderRadius: 18,
    padding: 14,
    marginBottom: 4,
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  infoBannerTitle: {
    fontSize: 14.5,
    fontWeight: '900',
    color: '#14532D',
    marginBottom: 3,
  },
  infoBannerDesc: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#166534',
    lineHeight: 18,
  },
  symbolCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 14,
  },
  triangleBadge: {
    width: 56,
    height: 56,
    borderRadius: 14,
    borderWidth: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8FAFC',
  },
  triangleCode: {
    fontSize: 18,
    fontWeight: '900',
  },
  triangleAbbr: {
    fontSize: 10,
    fontWeight: '800',
  },
  symbolInfoCol: {
    flex: 1,
  },
  symbolTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 3,
  },
  symbolStatus: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 22,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    padding: 22,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: '900',
    color: '#111827',
    marginBottom: 14,
  },
  modalBinRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 16,
    marginBottom: 14,
  },
  modalCategory: {
    fontSize: 15,
    fontWeight: '900',
    marginBottom: 2,
  },
  modalPrice: {
    fontSize: 13,
    fontWeight: '700',
    color: '#15803D',
  },
  howToBox: {
    backgroundColor: '#F0FDF4',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#BBF7D0',
    marginBottom: 18,
  },
  howToLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: '#14532D',
    marginBottom: 4,
  },
  howToText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#166534',
    lineHeight: 20,
  },
  closeModalBtn: {
    backgroundColor: '#22C55E',
    paddingVertical: 13,
    borderRadius: 22,
    alignItems: 'center',
  },
  closeModalBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});

