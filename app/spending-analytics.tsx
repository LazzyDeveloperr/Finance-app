import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../constants/theme';
import { spendingCategories, barChartData } from '../constants/data';
import { BarChart, ProgressBar } from '../components/Charts';

const { width } = Dimensions.get('window');

export default function SpendingAnalyticsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.title}>Spending Analytics</Text>
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="calendar-outline" size={20} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      {/* Period Selector */}
      <TouchableOpacity style={styles.periodBtn}>
        <Text style={styles.periodText}>This Month</Text>
        <Ionicons name="chevron-down" size={16} color={COLORS.white} />
      </TouchableOpacity>

      {/* Total */}
      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>Total Spent</Text>
        <Text style={styles.totalAmount}>$3,897.60</Text>
        <View style={styles.changeRow}>
          <Ionicons name="trending-up" size={14} color={COLORS.red} />
          <Text style={[styles.changeText, { color: COLORS.red }]}> +8.4% vs last month</Text>
        </View>

        {/* Bar Chart */}
        <View style={{ marginTop: 20, marginBottom: 8 }}>
          <BarChart data={barChartData} width={width - 40} height={120} activeIndex={3} />
        </View>
        <View style={styles.barLabels}>
          {barChartData.map((d) => (
            <Text key={d.label} style={styles.barLabel}>{d.label}</Text>
          ))}
        </View>
      </View>

      {/* Categories */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity><Text style={styles.seeAll}>See All</Text></TouchableOpacity>
        </View>
        {spendingCategories.map((cat) => (
          <View key={cat.name} style={styles.catRow}>
            <View style={[styles.catDot, { backgroundColor: cat.color }]} />
            <View style={{ flex: 1 }}>
              <View style={styles.catTopRow}>
                <Text style={styles.catName}>{cat.name}</Text>
                <Text style={styles.catAmount}>${cat.amount.toLocaleString()}</Text>
              </View>
              <View style={styles.catBarRow}>
                <ProgressBar value={cat.percentage} total={100} color={cat.color} />
                <Text style={styles.catPct}>{cat.percentage}%</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginBottom: 20, gap: 12 },
  backBtn: { width: 40, height: 40, backgroundColor: COLORS.surface, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  title: { flex: 1, fontSize: 18, fontWeight: '700', color: COLORS.white },
  iconBtn: { width: 40, height: 40, backgroundColor: COLORS.surface, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  periodBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, marginHorizontal: 20, marginBottom: 20, backgroundColor: COLORS.surface, alignSelf: 'flex-start', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border },
  periodText: { fontSize: 14, color: COLORS.white, fontWeight: '500' },
  totalCard: { marginHorizontal: 20, backgroundColor: COLORS.surface, borderRadius: 20, padding: 20, marginBottom: 24, borderWidth: 1, borderColor: COLORS.border },
  totalLabel: { fontSize: 13, color: COLORS.gray, marginBottom: 6 },
  totalAmount: { fontSize: 30, fontWeight: '800', color: COLORS.white },
  changeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  changeText: { fontSize: 12, fontWeight: '600' },
  barLabels: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 6 },
  barLabel: { fontSize: 11, color: COLORS.gray, textAlign: 'center' },
  section: { paddingHorizontal: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.white },
  seeAll: { fontSize: 13, color: COLORS.primary, fontWeight: '500' },
  catRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: COLORS.surface, borderRadius: 14, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  catDot: { width: 10, height: 10, borderRadius: 5, marginTop: 2 },
  catTopRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  catName: { fontSize: 14, fontWeight: '500', color: COLORS.white },
  catAmount: { fontSize: 14, fontWeight: '700', color: COLORS.white },
  catBarRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  catPct: { fontSize: 12, color: COLORS.gray, width: 32, textAlign: 'right' },
});
