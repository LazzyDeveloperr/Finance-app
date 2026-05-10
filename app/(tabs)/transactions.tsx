import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../../constants/theme';
import { transactions } from '../../constants/data';

const TABS = ['All', 'Income', 'Expense'];

export default function TransactionsScreen() {
  const [activeTab, setActiveTab] = useState('All');
  const insets = useSafeAreaInsets();

  const filtered = transactions.filter((t) => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Income') return t.type === 'income';
    return t.type === 'expense';
  });

  const groups = filtered.reduce<Record<string, typeof transactions>>((acc, t) => {
    if (!acc[t.date]) acc[t.date] = [];
    acc[t.date].push(t);
    return acc;
  }, {});

  return (
    <View style={[styles.container, { paddingTop: insets.top + 16 }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Transactions</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="options-outline" size={20} color={COLORS.white} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="search-outline" size={20} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabRow}>
        {TABS.map((t) => (
          <TouchableOpacity key={t} onPress={() => setActiveTab(t)} style={[styles.tab, activeTab === t && styles.tabActive]}>
            <Text style={[styles.tabText, activeTab === t && styles.tabTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }}>
        {Object.entries(groups).map(([date, items]) => (
          <View key={date} style={styles.group}>
            <Text style={styles.groupDate}>{date}</Text>
            {items.map((tx) => (
              <View key={tx.id} style={styles.txRow}>
                <View style={[styles.txIcon, { backgroundColor: tx.type === 'income' ? COLORS.greenBg : COLORS.redBg }]}>
                  <Text style={{ fontSize: 18 }}>{tx.icon}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.txName}>{tx.name}</Text>
                  <Text style={styles.txCategory}>{tx.category} · {tx.time}</Text>
                </View>
                <Text style={[styles.txAmount, { color: tx.amount > 0 ? COLORS.green : COLORS.white }]}>
                  {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                </Text>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, paddingHorizontal: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 24, fontWeight: '700', color: COLORS.white },
  headerRight: { flexDirection: 'row', gap: 10 },
  iconBtn: { width: 40, height: 40, backgroundColor: COLORS.surface, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  tabRow: { flexDirection: 'row', backgroundColor: COLORS.surface, borderRadius: 14, padding: 4, marginBottom: 20, borderWidth: 1, borderColor: COLORS.border },
  tab: { flex: 1, paddingVertical: 9, borderRadius: 10, alignItems: 'center' },
  tabActive: { backgroundColor: COLORS.primary },
  tabText: { fontSize: 14, fontWeight: '600', color: COLORS.gray },
  tabTextActive: { color: COLORS.white },
  group: { marginBottom: 8 },
  groupDate: { fontSize: 13, color: COLORS.gray, fontWeight: '600', marginBottom: 10, marginTop: 6 },
  txRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  txIcon: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  txName: { fontSize: 14, fontWeight: '600', color: COLORS.white, marginBottom: 3 },
  txCategory: { fontSize: 12, color: COLORS.gray },
  txAmount: { fontSize: 15, fontWeight: '700' },
});
