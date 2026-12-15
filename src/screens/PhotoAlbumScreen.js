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
  Alert,
} from 'react-native';
import {
  ChevronLeft,
  RefreshCw,
  Leaf,
  Zap,
  Package,
  Trash2,
  CheckCircle2,
  FolderOpen,
  Images,
  Settings,
} from 'lucide-react-native';
import Svg, { Path, Circle, Ellipse, G } from 'react-native-svg';
import { HillsFooterSvg } from '../components/TrashScanIllustrations';

/**
 * Custom Larb Pot SVG Illustration matching the mockup's spicy Larb pot!
 */
function LarbPotSvg({ size = 54 }) {
  return (
    <Svg width={size} height={size * 0.85} viewBox="0 0 64 54" fill="none">
      {/* Shadow */}
      <Ellipse cx="32" cy="48" rx="22" ry="4" fill="rgba(0,0,0,0.12)" />
      {/* Side Handles */}
      <Path
        d="M8 24H3C1.8 24 1 25 1 26.2C1 27.4 1.8 28.4 3 28.4H9"
        stroke="#334155"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <Path
        d="M56 24H61C62.2 24 63 25 63 26.2C63 27.4 62.2 28.4 61 28.4H55"
        stroke="#334155"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Dark Pot Base */}
      <Path
        d="M8 22H56L51 42C50 45.5 46.5 48 42.5 48H21.5C17.5 48 14 45.5 13 42L8 22Z"
        fill="#475569"
      />
      {/* Pot Rim */}
      <Ellipse cx="32" cy="22" rx="24" ry="8" fill="#1E293B" />
      {/* Spicy Larb Food Filling */}
      <Ellipse cx="32" cy="22" rx="20" ry="6.2" fill="#D97706" />
      {/* Minced Meat & Herbs */}
      <Circle cx="24" cy="21" r="3" fill="#B45309" />
      <Circle cx="36" cy="23" r="3.2" fill="#92400E" />
      <Circle cx="30" cy="20" r="2.8" fill="#F59E0B" />
      <Circle cx="41" cy="21" r="2.5" fill="#B45309" />
      {/* Mint Leaves & Red Chili Garnish */}
      <Circle cx="27" cy="22" r="2.2" fill="#16A34A" />
      <Circle cx="35" cy="20" r="2.2" fill="#22C55E" />
      <Path d="M29 19L33 23" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M38 22L42 20" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}

const ALBUM_CATEGORIES = [
  {
    id: 'recyclable',
    title: 'อัลบั้มขยะรีไซเคิล',
    shortName: 'ขยะรีไซเคิล',
    subtitle: 'ขวดพลาสติก กระป๋อง กระดาษ แก้ว',
    color: '#1D4ED8',
    iconColor: '#2563EB',
    pillColor: '#2563EB',
    bgColor: '#EBF4FF',
    borderColor: '#DBEAFE',
    icon: RefreshCw,
  },
  {
    id: 'organic',
    title: 'อัลบั้มขยะอินทรีย์',
    shortName: 'ขยะอินทรีย์',
    subtitle: 'เศษอาหาร เปลือกผลไม้ ใบไม้',
    color: '#15803D',
    iconColor: '#16A34A',
    pillColor: '#16A34A',
    bgColor: '#EAFBF0',
    borderColor: '#D1FAE5',
    icon: Leaf,
  },
  {
    id: 'hazardous',
    title: 'อัลบั้มขยะอันตราย',
    shortName: 'ขยะอันตราย',
    subtitle: 'ถ่านไฟฉาย แบตเตอรี่ หลอดไฟ\nเคมีภัณฑ์',
    color: '#DC2626',
    iconColor: '#DC2626',
    pillColor: '#EF4444',
    bgColor: '#FFF0F0',
    borderColor: '#FEE2E2',
    icon: Zap,
  },
  {
    id: 'general',
    title: 'อัลบั้มขยะทั่วไป',
    shortName: 'ขยะทั่วไป',
    subtitle: 'ถุงพลาสติก ซองขนม กล่องโฟม',
    color: '#D97706',
    iconColor: '#D97706',
    pillColor: '#F59E0B',
    bgColor: '#FFFBEB',
    borderColor: '#FEF3C7',
    icon: Package,
  },
  {
    id: 'special_larb',
    title: 'อัลบั้มวัตถุลาบ 🍲',
    shortName: 'วัตถุลาบ',
    subtitle: 'ภาพถ่ายหน้าคน (วัตถุลาบ)',
    color: '#6B21A8',
    iconColor: '#7E22CE',
    pillColor: '#7E22CE',
    bgColor: '#F7F2FF',
    borderColor: '#E9D5FF',
    isLarb: true,
    isWide: true,
  },
];

export default function PhotoAlbumScreen({
  historyList = [],
  onDeleteSingle,
  onDeleteMultiple,
  onClearCategory,
  onBack,
}) {
  const [openedAlbumId, setOpenedAlbumId] = useState(null);
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [previewPhoto, setPreviewPhoto] = useState(null);

  const getPhotosForCategory = (catId) => {
    return (historyList || []).filter(
      (item) => (item.category || 'recyclable').toLowerCase() === catId
    );
  };

  const currentAlbum = ALBUM_CATEGORIES.find((a) => a.id === openedAlbumId);
  const currentPhotos = openedAlbumId ? getPhotosForCategory(openedAlbumId) : [];

  const toggleSelectPhoto = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedIds.length === currentPhotos.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(currentPhotos.map((p) => p.id));
    }
  };

  // Delete single photo confirmation
  const handleConfirmDeleteSingle = (photo) => {
    const name = photo.nameTh || photo.name || 'รูปภาพนี้';
    Alert.alert(
      'ลบรูปภาพออกจากอัลบั้ม 🗑️',
      `ต้องการลบรูป "${name}" ออกจากแอปและเครื่องใช่หรือไม่?`,
      [
        { text: 'ยกเลิก', style: 'cancel' },
        {
          text: 'ลบรูปภาพ',
          style: 'destructive',
          onPress: () => {
            if (previewPhoto && previewPhoto.id === photo.id) {
              setPreviewPhoto(null);
            }
            if (onDeleteSingle) onDeleteSingle(photo.id);
          },
        },
      ]
    );
  };

  // Delete selected multiple photos confirmation
  const handleConfirmDeleteSelected = () => {
    if (selectedIds.length === 0) return;
    Alert.alert(
      'ลบรูปภาพที่เลือก 🗑️',
      `ต้องการลบรูปภาพจำนวน ${selectedIds.length} รูปออกจากแอปใช่หรือไม่?`,
      [
        { text: 'ยกเลิก', style: 'cancel' },
        {
          text: `ลบ ${selectedIds.length} รูป`,
          style: 'destructive',
          onPress: () => {
            if (onDeleteMultiple) onDeleteMultiple(selectedIds);
            setSelectedIds([]);
            setIsSelectMode(false);
          },
        },
      ]
    );
  };

  // Clear entire album confirmation
  const handleConfirmClearAlbum = () => {
    if (!currentAlbum || currentPhotos.length === 0) return;
    Alert.alert(
      `ล้าง${currentAlbum.title}ทั้งหมด 🗑️`,
      `ต้องการลบรูปภาพทั้งหมด ${currentPhotos.length} รูปในอัลบั้มนี้ใช่หรือไม่?`,
      [
        { text: 'ยกเลิก', style: 'cancel' },
        {
          text: 'ลบทั้งหมด',
          style: 'destructive',
          onPress: () => {
            if (onClearCategory) onClearCategory(currentAlbum.id);
            setSelectedIds([]);
            setIsSelectMode(false);
          },
        },
      ]
    );
  };

  const handleBackPress = () => {
    if (previewPhoto) {
      setPreviewPhoto(null);
      return;
    }
    if (isSelectMode) {
      setIsSelectMode(false);
      setSelectedIds([]);
      return;
    }
    if (openedAlbumId) {
      setOpenedAlbumId(null);
      return;
    }
    if (onBack) onBack();
  };

  // ================= FULL PAGE PHOTO VIEW (No Floating Modal) =================
  if (previewPhoto) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="#F4FBF7" />

        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => setPreviewPhoto(null)} activeOpacity={0.7}>
            <ChevronLeft size={24} color="#111827" strokeWidth={2.5} />
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {previewPhoto.nameTh || previewPhoto.name || 'รายละเอียดรูปภาพ'}
          </Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.fullPhotoDetailCard}>
            <View style={styles.fullPhotoImageWrap}>
              {previewPhoto.imageUri ? (
                <Image
                  source={{ uri: previewPhoto.imageUri }}
                  style={styles.fullPhotoImage}
                  resizeMode="cover"
                />
              ) : (
                <View style={styles.fullPhotoEmojiBox}>
                  <Text style={{ fontSize: 72 }}>{previewPhoto.imageEmoji || '📸'}</Text>
                </View>
              )}
            </View>

            <Text style={styles.fullPhotoTitle}>
              {previewPhoto.nameTh || previewPhoto.name}
            </Text>
            <Text style={styles.fullPhotoMeta}>
              วัสดุ: {previewPhoto.material || '-'} • บันทึกเมื่อ {previewPhoto.timestamp || 'วันนี้'}
            </Text>

            <TouchableOpacity
              style={styles.fullPhotoDeleteBtn}
              onPress={() => handleConfirmDeleteSingle(previewPhoto)}
              activeOpacity={0.85}
            >
              <Trash2 size={18} color="#FFFFFF" />
              <Text style={styles.fullPhotoDeleteText}>ลบรูปภาพนี้ออกจากแอป</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.backToAlbumsBtn}
              onPress={() => setPreviewPhoto(null)}
              activeOpacity={0.8}
            >
              <Text style={styles.backToAlbumsText}>← กลับไปหน้าอัลบั้ม</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4FBF7" />

      <View style={styles.bottomLandscape} pointerEvents="none">
        <HillsFooterSvg width={460} height={105} />
      </View>

      {/* Top Header matching Mockup */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={handleBackPress} activeOpacity={0.7}>
          <ChevronLeft size={24} color="#111827" strokeWidth={2.5} />
        </TouchableOpacity>

        <Text style={styles.headerTitle} numberOfLines={1}>
          {currentAlbum ? currentAlbum.title : 'อัลบั้มรูปภาพขยะ'}
        </Text>

        {/* Top-Right Gear Button or Select Mode Button */}
        {currentAlbum && currentPhotos.length > 0 ? (
          <TouchableOpacity
            style={[styles.selectModeBtn, isSelectMode && styles.selectModeBtnActive]}
            onPress={() => {
              setIsSelectMode(!isSelectMode);
              setSelectedIds([]);
            }}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.selectModeBtnText,
                isSelectMode && { color: '#FFFFFF' },
              ]}
            >
              {isSelectMode ? 'เสร็จสิ้น' : 'เลือกลบ'}
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.gearBtn}
            onPress={() =>
              Alert.alert(
                'จัดการอัลบั้มรูปภาพ 📸',
                'แตะเข้าอัลบั้มหมวดหมู่ที่ต้องการเพื่อดูรูปภาพที่เคยสแกน หรือกดลบรูปภาพออกจากตัวแอปได้ทันที'
              )
            }
            activeOpacity={0.75}
          >
            <Settings size={20} color="#16A34A" strokeWidth={2.3} />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* ===================== VIEW 1: ALBUM FOLDERS GRID (Matching Mockup 100%) ===================== */}
        {!openedAlbumId && (
          <>
            {/* Top Summary White Card */}
            <View style={styles.summaryBanner}>
              <View style={styles.summaryIconCircle}>
                <Images size={23} color="#16A34A" strokeWidth={2.2} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.summaryTitle}>
                  อัลบั้มรูปภาพแยกตามชนิดขยะ ({historyList.length} รูป)
                </Text>
                <Text style={styles.summarySub}>
                  แตะที่อัลบั้มเพื่อดูรูปภาพขยะแต่ละหมวดหมู่{'\n'}หรือเลือกลบรูปภาพออกจากแอป
                </Text>
              </View>
            </View>

            {/* 2x2 Grid + 5th Wide Card matching Mockup */}
            <View style={styles.albumsGrid}>
              {ALBUM_CATEGORIES.map((album) => {
                const photos = getPhotosForCategory(album.id);
                const IconComp = album.icon;

                return (
                  <TouchableOpacity
                    key={album.id}
                    style={[
                      styles.albumFolderCard,
                      album.isWide && styles.albumFolderCardWide,
                      {
                        backgroundColor: album.bgColor,
                        borderColor: album.borderColor,
                      },
                    ]}
                    onPress={() => {
                      setOpenedAlbumId(album.id);
                      setIsSelectMode(false);
                      setSelectedIds([]);
                    }}
                    activeOpacity={0.85}
                  >
                    {/* Top Icon & Count Pill Area */}
                    <View style={styles.cardTopArea}>
                      <View style={styles.centerIconWrap}>
                        {album.isLarb ? (
                          <LarbPotSvg size={54} />
                        ) : (
                          <IconComp
                            size={34}
                            color={album.iconColor}
                            strokeWidth={2.2}
                          />
                        )}
                      </View>

                      {/* Solid Colored Count Pill on Right */}
                      <View
                        style={[
                          styles.albumCountPill,
                          { backgroundColor: album.pillColor },
                        ]}
                      >
                        <Text style={styles.albumCountText}>{photos.length} รูป</Text>
                      </View>
                    </View>

                    {/* Bottom Title & Subtitle */}
                    <View style={styles.albumMetaBox}>
                      <Text
                        style={[styles.albumTitle, { color: album.color }]}
                        numberOfLines={1}
                      >
                        {album.shortName}
                      </Text>
                      <Text style={styles.albumSub} numberOfLines={2}>
                        {album.subtitle}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        )}

        {/* ===================== VIEW 2: INSIDE SELECTED ALBUM ===================== */}
        {openedAlbumId && currentAlbum && (
          <View>
            {/* Multi-select action bar */}
            {isSelectMode && currentPhotos.length > 0 && (
              <View style={styles.bulkActionBar}>
                <TouchableOpacity
                  style={styles.selectAllBtn}
                  onPress={handleSelectAll}
                  activeOpacity={0.75}
                >
                  <CheckCircle2
                    size={18}
                    color={
                      selectedIds.length === currentPhotos.length
                        ? '#16A34A'
                        : '#64748B'
                    }
                  />
                  <Text style={styles.selectAllText}>
                    {selectedIds.length === currentPhotos.length
                      ? 'ยกเลิกเลือกทั้งหมด'
                      : 'เลือกทั้งหมด'}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.deleteSelectedBtn,
                    selectedIds.length === 0 && { opacity: 0.45 },
                  ]}
                  disabled={selectedIds.length === 0}
                  onPress={handleConfirmDeleteSelected}
                  activeOpacity={0.8}
                >
                  <Trash2 size={15} color="#FFFFFF" />
                  <Text style={styles.deleteSelectedText}>
                    ลบที่เลือก ({selectedIds.length})
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Empty Album State */}
            {currentPhotos.length === 0 ? (
              <View style={styles.emptyAlbumCard}>
                <FolderOpen size={48} color="#94A3B8" />
                <Text style={styles.emptyAlbumTitle}>
                  ไม่มีรูปภาพใน{currentAlbum.title}
                </Text>
                <Text style={styles.emptyAlbumSub}>
                  รูปภาพขยะในหมวดนี้ถูกลบออกหมดแล้ว หรือยังไม่ได้ถ่ายภาพในหมวดนี้
                </Text>
              </View>
            ) : (
              <>
                {/* Photo Grid */}
                <View style={styles.photosGrid}>
                  {currentPhotos.map((photo) => {
                    const isChecked = selectedIds.includes(photo.id);
                    const displayName = photo.nameTh || photo.name || 'ขยะที่สแกน';

                    return (
                      <TouchableOpacity
                        key={photo.id}
                        style={[
                          styles.photoTile,
                          isChecked && styles.photoTileSelected,
                        ]}
                        onPress={() => {
                          if (isSelectMode) {
                            toggleSelectPhoto(photo.id);
                          } else {
                            setPreviewPhoto(photo);
                          }
                        }}
                        activeOpacity={0.85}
                      >
                        <View style={styles.tileImgWrap}>
                          {photo.imageUri ? (
                            <Image
                              source={{ uri: photo.imageUri }}
                              style={styles.tileImg}
                              resizeMode="cover"
                            />
                          ) : (
                            <View
                              style={[
                                styles.tileEmojiFallback,
                                { backgroundColor: currentAlbum.bgColor },
                              ]}
                            >
                              <Text style={{ fontSize: 38 }}>
                                {photo.imageEmoji || '📸'}
                              </Text>
                            </View>
                          )}

                          {/* Select Checkbox OR Quick Delete Trash Button */}
                          {isSelectMode ? (
                            <View
                              style={[
                                styles.checkboxCircle,
                                isChecked && styles.checkboxCircleChecked,
                              ]}
                            >
                              {isChecked && (
                                <CheckCircle2 size={18} color="#FFFFFF" />
                              )}
                            </View>
                          ) : (
                            <TouchableOpacity
                              style={styles.quickTrashBtn}
                              onPress={() => handleConfirmDeleteSingle(photo)}
                              activeOpacity={0.8}
                            >
                              <Trash2 size={14} color="#FFFFFF" strokeWidth={2.4} />
                            </TouchableOpacity>
                          )}
                        </View>

                        <View style={styles.tileInfoBox}>
                          <Text style={styles.tileTitle} numberOfLines={1}>
                            {displayName}
                          </Text>
                          <Text style={styles.tileTime}>{photo.timestamp || 'วันนี้'}</Text>
                        </View>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                {/* Clear Entire Album Button */}
                <TouchableOpacity
                  style={styles.clearAlbumBtn}
                  onPress={handleConfirmClearAlbum}
                  activeOpacity={0.8}
                >
                  <Trash2 size={16} color="#DC2626" />
                  <Text style={styles.clearAlbumBtnText}>
                    ลบรูปทั้งหมดในอัลบั้มนี้ ({currentPhotos.length} รูป)
                  </Text>
                </TouchableOpacity>
              </>
            )}

            <TouchableOpacity
              style={styles.backToAlbumsBtn}
              onPress={() => {
                setOpenedAlbumId(null);
                setIsSelectMode(false);
                setSelectedIds([]);
              }}
              activeOpacity={0.8}
            >
              <Text style={styles.backToAlbumsText}>← กลับไปหน้ารวมอัลบั้มทั้งหมด</Text>
            </TouchableOpacity>
          </View>
        )}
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
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '900',
    color: '#111827',
  },
  gearBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  selectModeBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#E2E8F0',
  },
  selectModeBtnActive: {
    backgroundColor: '#16A34A',
  },
  selectModeBtnText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#334155',
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 40,
  },
  summaryBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
    gap: 12,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  summaryIconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#DCFCE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#111827',
    marginBottom: 2,
  },
  summarySub: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#64748B',
    lineHeight: 16.5,
  },
  albumsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  albumFolderCard: {
    width: '48.2%',
    borderRadius: 20,
    paddingTop: 18,
    paddingBottom: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 1,
  },
  albumFolderCardWide: {
    width: '66%',
  },
  cardTopArea: {
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 4,
  },
  centerIconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -6,
  },
  albumCountPill: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    paddingHorizontal: 10,
    paddingVertical: 3.5,
    borderRadius: 12,
  },
  albumCountText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  albumMetaBox: {
    marginTop: 2,
  },
  albumTitle: {
    fontSize: 15,
    fontWeight: '900',
    marginBottom: 3,
  },
  albumSub: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#4B5563',
    lineHeight: 16,
  },
  bulkActionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    marginBottom: 14,
  },
  selectAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  selectAllText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#334155',
  },
  deleteSelectedBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#DC2626',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },
  deleteSelectedText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '800',
  },
  emptyAlbumCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 36,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginVertical: 12,
  },
  emptyAlbumTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
    marginTop: 12,
    marginBottom: 4,
  },
  emptyAlbumSub: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 19,
  },
  photosGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  photoTile: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    marginBottom: 4,
  },
  photoTileSelected: {
    borderColor: '#16A34A',
    borderWidth: 2.5,
  },
  tileImgWrap: {
    width: '100%',
    height: 142,
    position: 'relative',
    backgroundColor: '#F1F5F9',
  },
  tileImg: {
    width: '100%',
    height: '100%',
  },
  tileEmojiFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCircle: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    backgroundColor: 'rgba(15, 23, 42, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCircleChecked: {
    backgroundColor: '#16A34A',
    borderColor: '#16A34A',
  },
  quickTrashBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(220, 38, 38, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileInfoBox: {
    padding: 10,
  },
  tileTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 2,
  },
  tileTime: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
  },
  clearAlbumBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    paddingVertical: 13,
    borderRadius: 20,
    marginTop: 14,
  },
  clearAlbumBtnText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#DC2626',
  },
  backToAlbumsBtn: {
    marginTop: 12,
    paddingVertical: 13,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
  },
  backToAlbumsText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#334155',
  },
  fullPhotoDetailCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  fullPhotoImageWrap: {
    width: '100%',
    height: 280,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#F1F5F9',
    marginBottom: 14,
  },
  fullPhotoImage: {
    width: '100%',
    height: '100%',
  },
  fullPhotoEmojiBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullPhotoTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 4,
  },
  fullPhotoMeta: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 18,
  },
  fullPhotoDeleteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#DC2626',
    paddingVertical: 14,
    borderRadius: 22,
  },
  fullPhotoDeleteText: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '800',
  },
});
