import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../../constants/theme';
import { accounts, spendingCategories } from '../../constants/data';
import { DonutChart } from '../../components/Charts';

const { width } = Dimensions.get('window');

const quickActions = [
  { icon: 'scan-outline', label: 'Scan & Pay' },
  { icon: 'swap-horizontal-outline', label: 'Transfer' },
  { icon: 'receipt-outline', label: 'Bills' },
  { icon: 'ellipsis-horizontal', label: 'More' },
];

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 32 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Dashboard</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="notifications-outline" size={22} color={COLORS.white} />
          </TouchableOpacity>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AJ</Text>
          </View>
        </View>
      </View>

      {/* Balance Card */}
      <LinearGradient colors={['#1A1B2E', '#12131F']} style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Total Balance</Text>
        <View style={styles.balanceRow}>
          <Text style={styles.balanceAmount}>$24,735.80</Text>
          <Ionicons name="eye-outline" size={20} color={COLORS.gray} style={{ marginLeft: 10, marginTop: 6 }} />
        </View>
        <View style={styles.changeRow}>
          <Ionicons name="trending-up" size={14} color={COLORS.green} />
          <Text style={styles.changeText}> +12.9% vs last month</Text>
        </View>
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="arrow-up-outline" size={16} color={COLORS.white} />
            <Text style={styles.actionBtnText}> Send</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/add-money')} style={[styles.actionBtn, styles.actionBtnPrimary]}>
            <LinearGradient colors={['#6C5CE7', '#8E7CF8']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.actionBtnGrad}>
              <Ionicons name="add" size={16} color={COLORS.white} />
              <Text style={styles.actionBtnText}> Add Money</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Accounts */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Accounts</Text>
          <TouchableOpacity><Text style={styles.seeAll}>See All</Text></TouchableOpacity>
        </View>
        {accounts.map((acc) => (
          <View key={acc.id} style={styles.accountRow}>
            <View style={[styles.accountIcon, { backgroundColor: acc.color + '22' }]}>
              <Text style={{ fontSize: 18 }}>{acc.icon}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.accountName}>{acc.name}</Text>
              <Text style={styles.accountNum}>•••• {acc.number}</Text>
            </View>
            <Text style={[styles.accountBalance, { color: acc.balance < 0 ? COLORS.red : COLORS.white }]}>
              {acc.balance < 0 ? '-' : ''}${Math.abs(acc.balance).toLocaleString('en', { minimumFractionDigits: 2 })}
            </Text>
          </View>
        ))}
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickRow}>
          {quickActions.map((a, i) => (
            <TouchableOpacity
              key={i}
              style={styles.quickItem}
              onPress={() => { if (a.label === 'Transfer') router.push('/transfer'); }}
            >
              <View style={styles.quickIcon}>
                <Ionicons name={a.icon as any} size={22} color={COLORS.primary} />
              </View>
              <Text style={styles.quickLabel}>{a.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Spending Overview */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Spending Overview</Text>
          <TouchableOpacity onPress={() => router.push('/spending-analytics')}>
            <Text style={styles.seeAll}>This Month ▾</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.spendingCard}>
          <DonutChart
            segments={spendingCategories.map((c) => ({ color: c.color, percentage: c.percentage }))}
            size={130}
            strokeWidth={18}
            centerLabel="$3,897"
            centerSub="Total Spent"
          />
          <View style={styles.legendList}>
            {spendingCategories.slice(0, 4).map((c) => (
              <View key={c.name} style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: c.color }]} />
                <Text style={styles.legendName}>{c.name}</Text>
                <Text style={styles.legendAmt}>${c.amount.toLocaleString()}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 20 },
  headerTitle: { fontSize: 24, fontWeight: '700', color: COLORS.white },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBtn: { width: 40, height: 40, backgroundColor: COLORS.surface, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: COLORS.white, fontWeight: '700', fontSize: 13 },
  balanceCard: { marginHorizontal: 20, borderRadius: 20, padding: 22, marginBottom: 24, borderWidth: 1, borderColor: COLORS.border },
  balanceLabel: { fontSize: 13, color: COLORS.gray, marginBottom: 6 },
  balanceRow: { flexDirection: 'row', alignItems: 'center' },
  balanceAmount: { fontSize: 32, fontWeight: '800', color: COLORS.white },
  changeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6, marginBottom: 20 },
  changeText: { fontSize: 12, color: COLORS.green, fontWeight: '500' },
  actionRow: { flexDirection: 'row', gap: 12 },
  actionBtn: { flex: 1, height: 44, backgroundColor: COLORS.surface, borderRadius: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  actionBtnPrimary: { backgroundColor: 'transparent', borderWidth: 0, padding: 0 },
  actionBtnGrad: { flex: 1, height: 44, borderRadius: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  actionBtnText: { color: COLORS.white, fontWeight: '600', fontSize: 14 },
  section: { paddingHorizontal: 20, marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.white, marginBottom: 14 },
  seeAll: { fontSize: 13, color: COLORS.primary, fontWeight: '500' },
  accountRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  accountIcon: { width: 42, height: 42, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  accountName: { fontSize: 14, fontWeight: '600', color: COLORS.white, marginBottom: 2 },
  accountNum: { fontSize: 12, color: COLORS.gray },
  accountBalance: { fontSize: 15, fontWeight: '700' },
  quickRow: { flexDirection: 'row', justifyContent: 'space-between' },
  quickItem: { alignItems: 'center', gap: 8 },
  quickIcon: { width: 58, height: 58, backgroundColor: COLORS.surface, borderRadius: 16, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  quickLabel: { fontSize: 11, color: COLORS.gray, textAlign: 'center' },
  spendingCard: { backgroundColor: COLORS.surface, borderRadius: 20, padding: 18, flexDirection: 'row', alignItems: 'center', gap: 16, borderWidth: 1, borderColor: COLORS.border },
  legendList: { flex: 1, gap: 10 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendName: { fontSize: 12, color: COLORS.gray, flex: 1 },
  legendAmt: { fontSize: 12, color: COLORS.white, fontWeight: '600' },
});
