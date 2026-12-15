import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Platform } from 'react-native';
import { Home, Clock, BookOpen, User } from 'lucide-react-native';

export default function BottomTabBar({ activeTab, onSelectTab }) {
  const tabs = [
    { key: 'home', label: 'หน้าหลัก', icon: Home },
    { key: 'history', label: 'อัลบั้ม/ประวัติ', icon: Clock },
    { key: 'knowledge', label: 'ความรู้', icon: BookOpen },
    { key: 'profile', label: 'โปรไฟล์', icon: User },
  ];

  return (
    <View style={styles.outerWrap}>
      <View style={styles.container}>
        {tabs.map((tab) => {
          const isActive =
            activeTab === tab.key ||
            (tab.key === 'history' && activeTab === 'album') ||
            (tab.key === 'knowledge' && activeTab === 'dictionary');
          const color = isActive ? '#15803D' : '#64748B';
          const IconComp = tab.icon;

          return (
            <TouchableOpacity
              key={tab.key}
              style={styles.tabButton}
              onPress={() => onSelectTab(tab.key)}
              activeOpacity={0.75}
            >
              <View style={[styles.iconWrapper, isActive && styles.activeIconCircle]}>
                <IconComp
                  size={22}
                  color={color}
                  strokeWidth={isActive ? 2.5 : 1.9}
                  fill={isActive && tab.key === 'home' ? '#16A34A' : 'none'}
                />
              </View>
              <Text
                style={[
                  styles.tabLabel,
                  {
                    color: isActive ? '#15803D' : '#64748B',
                    fontWeight: isActive ? '800' : '600',
                  },
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerWrap: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 12,
  },
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingBottom: Platform.OS === 'ios' ? 22 : 10,
    paddingTop: 8,
    paddingHorizontal: 12,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
  },
  iconWrapper: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  activeIconCircle: {
    backgroundColor: '#DCFCE7',
  },
  tabLabel: {
    fontSize: 11.5,
  },
});
