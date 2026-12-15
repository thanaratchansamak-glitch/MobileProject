import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image,
  Platform,
  StatusBar,
  Modal,
  Alert,
} from 'react-native';
import {
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Leaf,
  Zap,
  Package,
  X,
  Camera,
  Trash2,
} from 'lucide-react-native';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { HillsFooterSvg } from '../components/TrashScanIllustrations';

/**
 * Custom Non-Bin Category Emblem Icons (Distinct from DisposalGuideScreen's trash bins!)
 */
function CategoryEmblem({ type }) {
  if (type === 'recyclable') {
    // Circular Recycle Loop Arrows Emblem
    return (
      <View style={[styles.emblemBox, { backgroundColor: '#DBEAFE' }]}>
        <RefreshCw size={26} color="#1D4ED8" strokeWidth={2.5} />
      </View>
    );
  }
  if (type === 'organic') {
    // Organic Sprout Leaf Emblem
    return (
      <View style={[styles.emblemBox, { backgroundColor: '#DCFCE7' }]}>
        <Leaf size={26} color="#15803D" strokeWidth={2.5} />
      </View>
    );
  }
  if (type === 'hazardous') {
    // Hazardous Lightning / Warning Shield Emblem
    return (
      <View style={[styles.emblemBox, { backgroundColor: '#FEE2E2' }]}>
        <Zap size={26} color="#DC2626" strokeWidth={2.5} />
      </View>
    );
  }
  if (type === 'special_larb') {
    // Special Larb Emblem
    return (
      <View style={[styles.emblemBox, { backgroundColor: '#F3E8FF' }]}>
        <Text style={{ fontSize: 26 }}>🍲</Text>
      </View>
    );
  }
  // General Waste Package / Cube Emblem
  return (
    <View style={[styles.emblemBox, { backgroundColor: '#FEF3C7' }]}>
      <Package size={26} color="#B45309" strokeWidth={2.5} />
    </View>
  );
}

const HISTORY_CATEGORIES = [
  {
    id: 'recyclable',
    title: 'หมวดขยะรีไซเคิล',
    subtitle: 'ขวดพลาสติก กระป๋อง กล่องกระดาษ แก้ว',
    badgeBg: '#DBEAFE',
    badgeColor: '#1E40AF',
    cardBg: '#F8FAFF',
    borderColor: '#BFDBFE',
  },
  {
    id: 'organic',
    title: 'หมวดขยะอินทรีย์',
    subtitle: 'เศษอาหาร เปลือกผลไม้ ใบไม้',
    badgeBg: '#DCFCE7',
    badgeColor: '#166534',
    cardBg: '#F4FDF7',
    borderColor: '#BBF7D0',
  },
  {
    id: 'hazardous',
    title: 'หมวดขยะอันตราย',
    subtitle: 'ถ่านไฟฉาย แบตเตอรี่ หลอดไฟ สเปรย์',
    badgeBg: '#FEE2E2',
    badgeColor: '#991B1B',
    cardBg: '#FFF8F8',
    borderColor: '#FECACA',
  },
  {
    id: 'general',
    title: 'หมวดขยะทั่วไป',
    subtitle: 'ถุงพลาสติก ซองขนม กล่องโฟม ทิชชู่',
    badgeBg: '#FEF3C7',
    badgeColor: '#92400E',
    cardBg: '#FFFDF5',
    borderColor: '#FDE68A',
  },
  {
    id: 'special_larb',
    title: 'หมวดขยะชนิดพิเศษคือลาบ 🍲',
    subtitle: 'วัตถุลาบ (ตรวจพบใบหน้าคน)',
    badgeBg: '#F3E8FF',
    badgeColor: '#7E22CE',
    cardBg: '#FAF5FF',
    borderColor: '#E9D5FF',
  },
];

export default function HistoryScreen({
  historyList = [],
  onItemPress,
  onDeleteItem,
  onBack,
}) {
  // null = Show Category Folders | 'recyclable' | 'organic' | 'hazardous' | 'general' | 'special_larb'
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [previewRecord, setPreviewRecord] = useState(null);

  const confirmDelete = (record) => {
    const title = record.nameTh || record.name || 'รูปภาพนี้';
    Alert.alert('ลบรูปภาพประวัติการสแกน 🗑️', `คุณต้องการลบรูป "${title}" ออกจากประวัติใช่หรือไม่?`, [
      { text: 'ยกเลิก', style: 'cancel' },
      {
        text: 'ลบรูปภาพ',
        style: 'destructive',
        onPress: () => {
          if (previewRecord && previewRecord.id === record.id) {
            setPreviewRecord(null);
          }
          if (onDeleteItem) {
            onDeleteItem(record.id);
          }
        },
      },
    ]);
  };

  // Group history items by category
  const getItemsByCategory = (catId) => {
    return (historyList || []).filter(
      (item) => (item.category || 'recyclable').toLowerCase() === catId
    );
  };

  const activeCatObj = HISTORY_CATEGORIES.find((c) => c.id === selectedCategory);
  const activeCatItems = selectedCategory ? getItemsByCategory(selectedCategory) : [];

  const handleHeaderBack = () => {
    if (selectedCategory) {
      setSelectedCategory(null);
    } else if (onBack) {
      onBack();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4FBF7" />

      <View style={styles.bottomLandscape} pointerEvents="none">
        <HillsFooterSvg width={450} height={100} />
      </View>

      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={handleHeaderBack} activeOpacity={0.7}>
          <ChevronLeft size={24} color="#111827" strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {activeCatObj ? activeCatObj.title : 'ประวัติการสแกน'}
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* VIEW 1: Category Folders Overview */}
        {!selectedCategory && (
          <>
            <View style={styles.introBanner}>
              <Text style={styles.introTitle}>คลังภาพขยะที่คุณเคยถ่าย 📸</Text>
              <Text style={styles.introSub}>
                เลือกหมวดหมู่ด้านล่างเพื่อดูรูปภาพขยะที่คุณเคยสแกนแยกตามแต่ละชนิด
              </Text>
            </View>

            <View style={styles.categoryList}>
              {HISTORY_CATEGORIES.map((cat) => {
                const itemsInCat = getItemsByCategory(cat.id);
                const latestPhoto = itemsInCat.find((i) => i.imageUri)?.imageUri;

                return (
                  <TouchableOpacity
                    key={cat.id}
                    style={[
                      styles.categoryFolderCard,
                      { backgroundColor: cat.cardBg, borderColor: cat.borderColor },
                    ]}
                    onPress={() => setSelectedCategory(cat.id)}
                    activeOpacity={0.82}
                  >
                    {/* Distinct Non-Bin Category Emblem */}
                    <CategoryEmblem type={cat.id} />

                    <View style={styles.catInfoCol}>
                      <View style={styles.catTitleRow}>
                        <Text style={[styles.catTitle, { color: cat.badgeColor }]}>
                          {cat.title}
                        </Text>
                      </View>
                      <Text style={styles.catSubtitle}>{cat.subtitle}</Text>

                      <View style={styles.countRow}>
                        <View style={[styles.countBadge, { backgroundColor: cat.badgeBg }]}>
                          <Camera size={12} color={cat.badgeColor} />
                          <Text style={[styles.countText, { color: cat.badgeColor }]}>
                            {itemsInCat.length} รูปภาพที่ถ่าย
                          </Text>
                        </View>
                      </View>
                    </View>

                    {/* Mini thumbnail preview of latest photo in this category */}
                    {latestPhoto ? (
                      <Image source={{ uri: latestPhoto }} style={styles.folderMiniThumb} />
                    ) : null}

                    <ChevronRight size={18} color="#94A3B8" />
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        )}

        {/* VIEW 2: Inside Selected Category -> Photo Gallery of Scanned Items */}
        {selectedCategory && activeCatObj && (
          <View>
            {/* Category Filter Bar */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterTabsRow}
            >
              {HISTORY_CATEGORIES.map((cat) => {
                const isSelected = cat.id === selectedCategory;
                const count = getItemsByCategory(cat.id).length;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    style={[
                      styles.filterChip,
                      isSelected && {
                        backgroundColor: cat.badgeColor,
                        borderColor: cat.badgeColor,
                      },
                    ]}
                    onPress={() => setSelectedCategory(cat.id)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.filterChipText,
                        isSelected && { color: '#FFFFFF', fontWeight: '800' },
                      ]}
                    >
                      {cat.title.replace('หมวด', '')} ({count})
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Empty State if no photos in this category yet */}
            {activeCatItems.length === 0 ? (
              <View style={styles.emptyBox}>
                <CategoryEmblem type={selectedCategory} />
                <Text style={styles.emptyTitle}>
                  ยังไม่มีรูปภาพใน{activeCatObj.title}
                </Text>
                <Text style={styles.emptyDesc}>
                  เมื่อคุณถ่ายภาพสแกนขยะที่เป็น{activeCatObj.title.replace('หมวด', '')}{' '}
                  รูปภาพจะถูกเก็บแยกไว้ในหมวดหมู่นี้โดยอัตโนมัติ
                </Text>
              </View>
            ) : (
              /* Photo Grid / Cards of Scanned Items in this Category */
              <View style={styles.photoGrid}>
                {activeCatItems.map((record) => {
                  const displayName = record.nameTh || record.name || 'ขยะที่สแกน';
                  return (
                    <TouchableOpacity
                      key={record.id}
                      style={styles.photoCard}
                      onPress={() => setPreviewRecord(record)}
                      activeOpacity={0.85}
                    >
                      {/* Captured Photo Preview */}
                      <View style={styles.photoImageWrap}>
                        {record.imageUri ? (
                          <Image
                            source={{ uri: record.imageUri }}
                            style={styles.capturedPhotoImg}
                            resizeMode="cover"
                          />
                        ) : (
                          <View
                            style={[
                              styles.photoPlaceholder,
                              { backgroundColor: activeCatObj.badgeBg },
                            ]}
                          >
                            <Text style={{ fontSize: 40 }}>
                              {record.imageEmoji || '📸'}
                            </Text>
                          </View>
                        )}

                        <View
                          style={[
                            styles.photoCategoryTag,
                            { backgroundColor: activeCatObj.badgeColor },
                          ]}
                        >
                          <Text style={styles.photoCategoryTagText}>
                            {activeCatObj.title.replace('หมวด', '')}
                          </Text>
                        </View>

                        {/* Quick Delete Button on Top-Left of Photo Card */}
                        <TouchableOpacity
                          style={styles.deleteCardBtn}
                          onPress={() => confirmDelete(record)}
                          activeOpacity={0.8}
                        >
                          <Trash2 size={14} color="#FFFFFF" strokeWidth={2.4} />
                        </TouchableOpacity>
                      </View>

                      {/* Photo Info Footer */}
                      <View style={styles.photoCardFooter}>
                        <Text style={styles.photoItemTitle} numberOfLines={1}>
                          {displayName}
                        </Text>
                        <Text style={styles.photoItemMaterial}>
                          วัสดุ: {record.material || 'ทั่วไป'}
                        </Text>
                        <Text style={styles.photoItemTime}>
                          {record.timestamp || 'วันนี้'}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}

            <TouchableOpacity
              style={styles.backToFoldersBtn}
              onPress={() => setSelectedCategory(null)}
              activeOpacity={0.8}
            >
              <Text style={styles.backToFoldersText}>← กลับไปเลือกหมวดหมู่ขยะทั้งหมด</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {/* Full Photo Preview Modal when tapping a scanned photo */}
      <Modal visible={!!previewRecord} animationType="fade" transparent>
        <View style={styles.modalOverlay}>
          {previewRecord && (
            <View style={styles.modalCard}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  {previewRecord.nameTh || previewRecord.name}
                </Text>
                <TouchableOpacity onPress={() => setPreviewRecord(null)}>
                  <X size={22} color="#475569" />
                </TouchableOpacity>
              </View>

              <View style={styles.modalImageContainer}>
                {previewRecord.imageUri ? (
                  <Image
                    source={{ uri: previewRecord.imageUri }}
                    style={styles.modalFullImage}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.modalEmojiFallback}>
                    <Text style={{ fontSize: 64 }}>{previewRecord.imageEmoji || '📸'}</Text>
                  </View>
                )}
              </View>

              <View style={styles.modalMetaBox}>
                <Text style={styles.modalMetaRow}>
                  <Text style={{ fontWeight: '800' }}>หมวดหมู่: </Text>
                  {activeCatObj?.title.replace('หมวด', '')}
                </Text>
                <Text style={styles.modalMetaRow}>
                  <Text style={{ fontWeight: '800' }}>วัสดุ: </Text>
                  {previewRecord.material || '-'}
                </Text>
                <Text style={styles.modalMetaRow}>
                  <Text style={{ fontWeight: '800' }}>เวลาที่สแกน: </Text>
                  {previewRecord.timestamp || 'วันนี้'}
                </Text>
              </View>

              <View style={styles.modalBtnRow}>
                <TouchableOpacity
                  style={styles.modalGuideBtn}
                  onPress={() => {
                    const rec = previewRecord;
                    setPreviewRecord(null);
                    if (onItemPress) onItemPress(rec);
                  }}
                >
                  <Text style={styles.modalGuideBtnText}>ดูวิธีทิ้งขยะชนิดนี้</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.modalDeleteBtn}
                  onPress={() => confirmDelete(previewRecord)}
                >
                  <Trash2 size={16} color="#DC2626" />
                  <Text style={styles.modalDeleteBtnText}>ลบรูป</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.modalCloseBtn}
                  onPress={() => setPreviewRecord(null)}
                >
                  <Text style={styles.modalCloseBtnText}>ปิด</Text>
                </TouchableOpacity>
              </View>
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
  introBanner: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  introTitle: {
    fontSize: 15.5,
    fontWeight: '900',
    color: '#111827',
    marginBottom: 4,
  },
  introSub: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#4B5563',
    lineHeight: 18,
  },
  categoryList: {
    gap: 12,
  },
  categoryFolderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 22,
    borderWidth: 1.5,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  emblemBox: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  catInfoCol: {
    flex: 1,
  },
  catTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
  },
  catTitle: {
    fontSize: 16,
    fontWeight: '900',
  },
  catSubtitle: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#4B5563',
    marginBottom: 8,
  },
  countRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  countText: {
    fontSize: 11.5,
    fontWeight: '800',
  },
  folderMiniThumb: {
    width: 46,
    height: 46,
    borderRadius: 12,
    marginRight: 8,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  filterTabsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingBottom: 14,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginVertical: 10,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
    marginTop: 14,
    marginBottom: 6,
  },
  emptyDesc: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
  },
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  photoCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 4,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  photoImageWrap: {
    width: '100%',
    height: 140,
    backgroundColor: '#F1F5F9',
    position: 'relative',
  },
  capturedPhotoImg: {
    width: '100%',
    height: '100%',
  },
  photoPlaceholder: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoCategoryTag: {
    position: 'absolute',
    top: 8,
    right: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  photoCategoryTagText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  deleteCardBtn: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(220, 38, 38, 0.88)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoCardFooter: {
    padding: 12,
  },
  photoItemTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#111827',
    marginBottom: 2,
  },
  photoItemMaterial: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#475569',
    marginBottom: 4,
  },
  photoItemTime: {
    fontSize: 11,
    fontWeight: '600',
    color: '#94A3B8',
  },
  backToFoldersBtn: {
    marginTop: 18,
    backgroundColor: '#FFFFFF',
    paddingVertical: 13,
    borderRadius: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  backToFoldersText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#374151',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#111827',
    flex: 1,
  },
  modalImageContainer: {
    width: '100%',
    height: 240,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#F1F5F9',
    marginBottom: 14,
  },
  modalFullImage: {
    width: '100%',
    height: '100%',
  },
  modalEmojiFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalMetaBox: {
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 14,
    marginBottom: 16,
    gap: 4,
  },
  modalMetaRow: {
    fontSize: 13.5,
    color: '#334155',
    fontWeight: '600',
  },
  modalBtnRow: {
    flexDirection: 'row',
    gap: 10,
  },
  modalGuideBtn: {
    flex: 1,
    backgroundColor: '#22C55E',
    paddingVertical: 13,
    borderRadius: 20,
    alignItems: 'center',
  },
  modalGuideBtnText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '800',
  },
  modalDeleteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderRadius: 20,
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  modalDeleteBtnText: {
    color: '#DC2626',
    fontSize: 13.5,
    fontWeight: '800',
  },
  modalCloseBtn: {
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
  },
  modalCloseBtnText: {
    color: '#475569',
    fontSize: 14,
    fontWeight: '800',
  },
});
