import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  StatusBar,
} from 'react-native';

// Screens
import AuthScreen from './src/screens/AuthScreen';
import HomeScreen from './src/screens/HomeScreen';
import ScanScreen from './src/screens/ScanScreen';
import AnalyzingScreen from './src/screens/AnalyzingScreen';
import ResultScreen from './src/screens/ResultScreen';
import DisposalGuideScreen from './src/screens/DisposalGuideScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import PhotoAlbumScreen from './src/screens/PhotoAlbumScreen';
import KnowledgeScreen from './src/screens/KnowledgeScreen';
import WasteDictionaryScreen from './src/screens/WasteDictionaryScreen';
import ProfileScreen from './src/screens/ProfileScreen';

// Components & Services
import BottomTabBar from './src/components/BottomTabBar';
import { WASTE_ITEMS } from './src/data/wasteDatabase';
import {
  getHistory,
  addScanRecord,
  deleteHistoryRecord,
  deleteMultipleHistoryRecords,
  clearCategoryHistoryRecords,
  getCurrentUser,
  logoutUserAccount,
} from './src/services/storageService';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  const [activeTab, setActiveTab] = useState('home');
  // Full-screen flows: 'main' | 'scan' | 'analyzing' | 'result' | 'guide'
  const [currentFlow, setCurrentFlow] = useState('main');
  const [guidePreviousFlow, setGuidePreviousFlow] = useState('main');

  const [historyList, setHistoryList] = useState([]);
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [detectedItem, setDetectedItem] = useState(WASTE_ITEMS[0]);
  const [toastMessage, setToastMessage] = useState('');

  // Load persisted user and history
  useEffect(() => {
    async function loadData() {
      const u = await getCurrentUser();
      const h = await getHistory();
      setCurrentUser(u);
      setHistoryList(h);
      setAuthChecked(true);
    }
    loadData();
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Start scanning
  const handleStartScan = () => {
    setCurrentFlow('scan');
  };

  // Photo captured or picked
  const handlePhotoCaptured = (uri) => {
    setCapturedPhoto(uri);
    setCurrentFlow('analyzing');
  };

  // Analysis complete from Gemini AI -> Only save to History/Album if AI succeeded!
  const handleAnalysisComplete = async (geminiItem) => {
    if (!geminiItem || geminiItem.isError) {
      const errorObj = geminiItem || {
        isError: true,
        errorTitle: 'ไม่สามารถเก็บข้อมูลนี้ได้ เนื่องจาก AI ไม่ทำงาน',
        errorReason: 'ระบบ AI ขัดข้องหรือไม่สามารถเชื่อมต่อได้ รูปภาพนี้จึงไม่ถูกบันทึกไว้ในแอป',
      };
      setDetectedItem(errorObj);
      setCurrentFlow('result');
      return;
    }

    setDetectedItem(geminiItem);

    // Automatically record the scan + photo into history ONLY when AI succeeds
    const res = await addScanRecord(geminiItem, capturedPhoto);
    if (res && res.history) {
      setHistoryList(res.history);
    }

    setCurrentFlow('result');
  };

  // View Disposal Guide
  const handleViewGuide = (item) => {
    if (item) setDetectedItem(item);
    setGuidePreviousFlow('result');
    setCurrentFlow('guide');
  };

  // Complete Disposal Guide
  const handleCompleteGuide = async () => {
    showToast(`เยี่ยมมาก! ขอบคุณที่ช่วยคัดแยกขยะอย่างถูกวิธี 🌱`);
    setCurrentFlow('main');
    setActiveTab('home');
  };

  // Delete scan record from history
  const handleDeleteHistoryItem = async (recordId) => {
    const updated = await deleteHistoryRecord(recordId);
    if (updated) {
      setHistoryList(updated);
      showToast('ลบรูปภาพออกจากแอปเรียบร้อยแล้ว 🗑️');
    }
  };

  // Delete multiple selected photos from album
  const handleDeleteMultipleItems = async (recordIds) => {
    const updated = await deleteMultipleHistoryRecords(recordIds);
    if (updated) {
      setHistoryList(updated);
      showToast(`ลบรูปภาพจำนวน ${recordIds.length} รูปเรียบร้อยแล้ว 🗑️`);
    }
  };

  // Clear all photos in a category album
  const handleClearCategoryAlbum = async (categoryId) => {
    const updated = await clearCategoryHistoryRecords(categoryId);
    if (updated) {
      setHistoryList(updated);
      showToast('ลบรูปภาพทั้งหมดในอัลบั้มนี้เรียบร้อยแล้ว 🗑️');
    }
  };

  // Logout
  const handleLogout = async () => {
    await logoutUserAccount();
    setCurrentUser(null);
    setActiveTab('home');
    setCurrentFlow('main');
  };

  const handleTabSelect = (tabKey) => {
    if (tabKey === 'scan') {
      handleStartScan();
    } else {
      setActiveTab(tabKey);
      setCurrentFlow('main');
    }
  };

  if (!authChecked) {
    return <View style={styles.container} />;
  }

  // ===================== AUTH SCREEN (Login & Register) =====================
  if (!currentUser) {
    return (
      <AuthScreen
        onLoginSuccess={(loggedInUser) => {
          setCurrentUser(loggedInUser);
          setActiveTab('home');
        }}
      />
    );
  }

  // ===================== FULL-SCREEN FLOW SCREENS =====================

  // Screen 2: Camera Scan Screen
  if (currentFlow === 'scan') {
    return (
      <ScanScreen
        onClose={() => setCurrentFlow('main')}
        onCapture={handlePhotoCaptured}
      />
    );
  }

  // Screen 3: Analyzing Screen
  if (currentFlow === 'analyzing') {
    return (
      <AnalyzingScreen
        photoUri={capturedPhoto}
        onCancel={() => setCurrentFlow('main')}
        onComplete={handleAnalysisComplete}
      />
    );
  }

  // Screen 4: Result Screen
  if (currentFlow === 'result') {
    return (
      <ResultScreen
        item={detectedItem}
        capturedPhoto={capturedPhoto}
        onBack={() => setCurrentFlow('main')}
        onRescan={() => setCurrentFlow('scan')}
        onViewGuide={handleViewGuide}
      />
    );
  }

  // Screen 5: Disposal Guide Screen
  if (currentFlow === 'guide') {
    const isFromResult = guidePreviousFlow === 'result';
    return (
      <DisposalGuideScreen
        item={isFromResult ? detectedItem : null}
        initialTab={isFromResult ? 'method' : 'type'}
        onBack={() => setCurrentFlow(guidePreviousFlow)}
        onCompleteGuide={handleCompleteGuide}
      />
    );
  }

  // ===================== MAIN SCREENS WITH BOTTOM TAB BAR =====================
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#EAFBF0" />

      <View style={styles.screenContainer}>
        {/* Screen 1: Home */}
        {activeTab === 'home' && (
          <HomeScreen
            onScanPress={handleStartScan}
            onNavigateTab={(dest) => {
              if (dest === 'guide') {
                setGuidePreviousFlow('main');
                setCurrentFlow('guide');
              } else if (dest === 'album') setActiveTab('album');
              else if (dest === 'dictionary') setActiveTab('dictionary');
              else if (dest === 'knowledge') setActiveTab('knowledge');
              else setActiveTab(dest);
            }}
          />
        )}

        {/* Photo Album Screen (อัลบั้มรูปภาพขยะแยกตามหมวดหมู่) */}
        {activeTab === 'album' && (
          <PhotoAlbumScreen
            historyList={historyList}
            onDeleteSingle={handleDeleteHistoryItem}
            onDeleteMultiple={handleDeleteMultipleItems}
            onClearCategory={handleClearCategoryAlbum}
            onBack={() => setActiveTab('home')}
          />
        )}

        {/* Screen 6: History (Also uses the Photo Album experience) */}
        {activeTab === 'history' && (
          <PhotoAlbumScreen
            historyList={historyList}
            onDeleteSingle={handleDeleteHistoryItem}
            onDeleteMultiple={handleDeleteMultipleItems}
            onClearCategory={handleClearCategoryAlbum}
            onBack={() => setActiveTab('home')}
          />
        )}

        {/* Useful Replacement Feature: สารานุกรมแยกขยะ & ราคารีไซเคิล */}
        {activeTab === 'dictionary' && (
          <WasteDictionaryScreen
            onBack={() => setActiveTab('home')}
          />
        )}

        {/* Screen 8: Knowledge Hub */}
        {activeTab === 'knowledge' && (
          <KnowledgeScreen
            onBack={() => setActiveTab('home')}
          />
        )}

        {/* Screen 10: Profile */}
        {activeTab === 'profile' && (
          <ProfileScreen
            user={currentUser}
            onUserUpdated={(updatedUser) => setCurrentUser(updatedUser)}
            onLogout={handleLogout}
          />
        )}
      </View>

      {/* Persistent Bottom Tab Bar */}
      <BottomTabBar activeTab={activeTab} onSelectTab={handleTabSelect} />

      {/* Global Toast */}
      {toastMessage ? (
        <View style={styles.toastBox} pointerEvents="none">
          <Text style={styles.toastText}>{toastMessage}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4FBF7',
  },
  screenContainer: {
    flex: 1,
  },
  toastBox: {
    position: 'absolute',
    bottom: 84,
    left: 20,
    right: 20,
    alignItems: 'center',
    zIndex: 999,
  },
  toastText: {
    backgroundColor: 'rgba(17, 24, 39, 0.94)',
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
});
