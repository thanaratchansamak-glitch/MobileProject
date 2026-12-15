import AsyncStorage from '@react-native-async-storage/async-storage';
import { WASTE_ITEMS } from '../data/wasteDatabase';

const HISTORY_KEY = '@recycle_guide_history';
const STATS_KEY = '@recycle_guide_stats';
const USER_KEY = '@recycle_guide_user';

const INITIAL_STATS = {
  scans: 32,
  sortedKg: 12.4,
  co2SavedKg: 8.7,
  breakdown: {
    recyclable: 7.1,
    organic: 3.2,
    general: 1.5,
    hazardous: 0.6,
  },
};

const INITIAL_HISTORY = [
  {
    id: 'hist-1',
    name: 'Plastic Bottle',
    nameTh: 'ขวดน้ำพลาสติกใส',
    material: 'PET',
    category: 'recyclable',
    timestamp: 'เมื่อวานนี้ • 14:32',
    dateGroup: 'Today',
    weightKg: 0.03,
    co2Kg: 0.06,
    symbol: 'PET 01',
    imageEmoji: '🍾',
    imageUri: 'https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'hist-2',
    name: 'Cardboard Box',
    nameTh: 'กล่องกระดาษลัง',
    material: 'Cardboard',
    category: 'recyclable',
    timestamp: 'เมื่อวานนี้ • 11:20',
    dateGroup: 'Today',
    weightKg: 0.15,
    co2Kg: 0.2,
    symbol: 'PAP 20',
    imageEmoji: '📦',
    imageUri: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'hist-3',
    name: 'Fruit & Food Scraps',
    nameTh: 'เศษอาหารและเปลือกผลไม้',
    material: 'Organic',
    category: 'organic',
    timestamp: '30 ต.ค. • 18:45',
    dateGroup: 'This Week',
    weightKg: 0.12,
    co2Kg: 0.08,
    symbol: 'BIO',
    imageEmoji: '🍎',
    imageUri: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'hist-4',
    name: 'Plastic Bag & Wrapper',
    nameTh: 'ถุงพลาสติกและซองขนม',
    material: 'Multi-layer',
    category: 'general',
    timestamp: '29 ต.ค. • 20:17',
    dateGroup: 'This Week',
    weightKg: 0.01,
    co2Kg: 0.02,
    symbol: 'OTHER 07',
    imageEmoji: '🛍️',
    imageUri: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=600&q=80',
  },
];

export async function getStats() {
  try {
    const raw = await AsyncStorage.getItem(STATS_KEY);
    if (raw) return JSON.parse(raw);
    await AsyncStorage.setItem(STATS_KEY, JSON.stringify(INITIAL_STATS));
    return INITIAL_STATS;
  } catch (err) {
    return INITIAL_STATS;
  }
}

export async function getHistory() {
  try {
    const raw = await AsyncStorage.getItem(HISTORY_KEY);
    if (raw) return JSON.parse(raw);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(INITIAL_HISTORY));
    return INITIAL_HISTORY;
  } catch (err) {
    return INITIAL_HISTORY;
  }
}

export async function addScanRecord(wasteItem, imageUri = null) {
  try {
    const currentHistory = await getHistory();
    const currentStats = await getStats();

    const weight = wasteItem.weightKg || 0.05;
    const co2 = wasteItem.co2Kg || 0.1;
    const cat = wasteItem.category || 'recyclable';

    const now = new Date();
    const timeStr = `วันนี้ • ${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;

    const newRecord = {
      id: 'scan-' + Date.now(),
      name: wasteItem.name || 'Plastic Bottle',
      nameTh: wasteItem.nameTh || wasteItem.name || 'ขยะที่สแกน',
      material: wasteItem.material || 'PET',
      category: (wasteItem.category || 'recyclable').toLowerCase(),
      timestamp: timeStr,
      dateGroup: 'Today',
      weightKg: weight,
      co2Kg: co2,
      symbol: wasteItem.symbol?.abbr || 'RECYCLE',
      imageEmoji: wasteItem.imageEmoji || '♻️',
      imageUri: imageUri,
      itemData: wasteItem,
    };

    const updatedHistory = [newRecord, ...currentHistory];
    const updatedStats = {
      ...currentStats,
      scans: (currentStats.scans || 0) + 1,
      sortedKg: Number(((currentStats.sortedKg || 0) + weight).toFixed(2)),
      co2SavedKg: Number(((currentStats.co2SavedKg || 0) + co2).toFixed(2)),
      breakdown: {
        ...currentStats.breakdown,
        [cat]: Number((((currentStats.breakdown && currentStats.breakdown[cat]) || 0) + weight).toFixed(2)),
      },
    };

    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
    await AsyncStorage.setItem(STATS_KEY, JSON.stringify(updatedStats));

    return { history: updatedHistory, stats: updatedStats };
  } catch (err) {
    console.log('Error adding scan record:', err);
    return null;
  }
}

export async function deleteHistoryRecord(recordId) {
  try {
    const currentHistory = await getHistory();
    const updatedHistory = currentHistory.filter((item) => item.id !== recordId);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
    return updatedHistory;
  } catch (err) {
    console.log('Error deleting history record:', err);
    return null;
  }
}

export async function deleteMultipleHistoryRecords(recordIds = []) {
  try {
    const currentHistory = await getHistory();
    const idSet = new Set(recordIds);
    const updatedHistory = currentHistory.filter((item) => !idSet.has(item.id));
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
    return updatedHistory;
  } catch (err) {
    console.log('Error deleting multiple records:', err);
    return null;
  }
}

export async function clearCategoryHistoryRecords(categoryId) {
  try {
    const currentHistory = await getHistory();
    const updatedHistory = currentHistory.filter(
      (item) => (item.category || 'recyclable').toLowerCase() !== categoryId.toLowerCase()
    );
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
    return updatedHistory;
  } catch (err) {
    console.log('Error clearing category records:', err);
    return null;
  }
}

export async function clearHistoryData() {
  try {
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify([]));
    await AsyncStorage.setItem(STATS_KEY, JSON.stringify(INITIAL_STATS));
    return true;
  } catch (err) {
    return false;
  }
}

// ===================== USER AUTH & PROFILE =====================
const ACCOUNTS_KEY = '@trashscan_accounts';
const CURRENT_USER_KEY = '@trashscan_current_user';

export async function getRegisteredUsers() {
  try {
    const raw = await AsyncStorage.getItem(ACCOUNTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    return [];
  }
}

export async function registerUserAccount({ username, password, firstName, lastName }) {
  try {
    const users = await getRegisteredUsers();
    const cleanUsername = username.trim();
    const exists = users.find(
      (u) => u.username.toLowerCase() === cleanUsername.toLowerCase()
    );
    if (exists) {
      return { ok: false, error: 'ชื่อผู้ใช้นี้ถูกใช้งานแล้ว กรุณาใช้ชื่ออื่น' };
    }

    const newUser = {
      id: 'user-' + Date.now(),
      username: cleanUsername,
      password: password,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      displayName: `${firstName.trim()} ${lastName.trim()}`.trim() || cleanUsername,
      avatarUri: null,
    };

    const updatedUsers = [...users, newUser];
    await AsyncStorage.setItem(ACCOUNTS_KEY, JSON.stringify(updatedUsers));
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
    return { ok: true, user: newUser };
  } catch (err) {
    return { ok: false, error: 'เกิดข้อผิดพลาดในการลงทะเบียน' };
  }
}

export async function loginUserAccount(username, password) {
  try {
    const users = await getRegisteredUsers();
    const cleanUsername = username.trim();
    const found = users.find(
      (u) =>
        u.username.toLowerCase() === cleanUsername.toLowerCase() &&
        u.password === password
    );

    if (!found) {
      return { ok: false, error: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง' };
    }

    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(found));
    return { ok: true, user: found };
  } catch (err) {
    return { ok: false, error: 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ' };
  }
}

export async function getCurrentUser() {
  try {
    const raw = await AsyncStorage.getItem(CURRENT_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    return null;
  }
}

export async function updateUserProfile(updates) {
  try {
    const current = await getCurrentUser();
    if (!current) return null;

    const updatedUser = {
      ...current,
      ...updates,
    };

    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));

    const users = await getRegisteredUsers();
    const updatedList = users.map((u) => (u.id === updatedUser.id ? updatedUser : u));
    await AsyncStorage.setItem(ACCOUNTS_KEY, JSON.stringify(updatedList));

    return updatedUser;
  } catch (err) {
    return null;
  }
}

export async function logoutUserAccount() {
  try {
    await AsyncStorage.removeItem(CURRENT_USER_KEY);
    return true;
  } catch (err) {
    return false;
  }
}

