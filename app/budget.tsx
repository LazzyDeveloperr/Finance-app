import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../constants/theme';
import { budgetCategories } from '../constants/data';
import { DonutChart, ProgressBar } from '../components/Charts';

const totalBudget = 5000;
const totalSpent = 3897.60;
const remaining = totalBudget - totalSpent;
const usedPct = Math.round((totalSpent / totalBudget) * 100);

export default function BudgetScreen() {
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
        <Text style={styles.title}>Budget</Text>
        <TouchableOpacity><Text style={styles.editBtn}>Edit</Text></TouchableOpacity>
      </View>

      {/* Monthly Budget Card */}
      <View style={styles.budgetCard}>
        <Text style={styles.budgetLabel}>Monthly Budget</Text>
        <Text style={styles.budgetAmount}>${totalBudget.toLocaleString()}.00</Text>

        {/* Donut + Stats */}
        <View style={styles.donutRow}>
          <DonutChart
            segments={[
              { color: COLORS.primary, percentage: usedPct },
              { color: COLORS.surface, percentage: 100 - usedPct },
            ]}
            size={140}
            strokeWidth={16}
            centerLabel={`${usedPct}%`}
            centerSub="Used"
          />
          <View style={styles.statsCol}>
            <View style={styles.statItem}>
              <View style={[styles.statDot, { backgroundColor: COLORS.primary }]} />
              <View>
                <Text style={styles.statLabel}>Spent</Text>
                <Text style={styles.statValue}>${totalSpent.toLocaleString('en', { minimumFractionDigits: 2 })}</Text>
              </View>
            </View>
            <View style={styles.statItem}>
              <View style={[styles.statDot, { backgroundColor: COLORS.green }]} />
              <View>
                <Text style={styles.statLabel}>Remaining</Text>
                <Text style={[styles.statValue, { color: COLORS.green }]}>${remaining.toFixed(2)}</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Budget by Category */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Budget by Category</Text>
        {budgetCategories.map((cat) => {
          const pct = Math.round((cat.spent / cat.total) * 100);
          return (
            <View key={cat.name} style={styles.catCard}>
              <View style={styles.catHeader}>
                <View style={[styles.catDot, { backgroundColor: cat.color }]} />
                <Text style={styles.catName}>{cat.name}</Text>
                <Text style={styles.catPct}>{pct}%</Text>
              </View>
              <ProgressBar value={cat.spent} total={cat.total} color={cat.color} />
              <View style={styles.catFooter}>
                <Text style={styles.catSpent}>${cat.spent.toLocaleString()}</Text>
                <Text style={styles.catTotal}>/${cat.total.toLocaleString()}</Text>
              </View>
            </View>
          );
        })}
      </View>

      {/* Add Budget */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.addBtn}>
          <Ionicons name="add" size={20} color={COLORS.primary} />
          <Text style={styles.addBtnText}>Add Budget</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginBottom: 24 },
  backBtn: { width: 40, height: 40, backgroundColor: COLORS.surface, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  title: { flex: 1, fontSize: 20, fontWeight: '700', color: COLORS.white, textAlign: 'center' },
  editBtn: { fontSize: 14, color: COLORS.primary, fontWeight: '600' },
  budgetCard: { marginHorizontal: 20, backgroundColor: COLORS.surface, borderRadius: 20, padding: 22, marginBottom: 24, borderWidth: 1, borderColor: COLORS.border },
  budgetLabel: { fontSize: 13, color: COLORS.gray, marginBottom: 6 },
  budgetAmount: { fontSize: 28, fontWeight: '800', color: COLORS.white, marginBottom: 24 },
  donutRow: { flexDirection: 'row', alignItems: 'center', gap: 24 },
  statsCol: { flex: 1, gap: 20 },
  statItem: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  statDot: { width: 10, height: 10, borderRadius: 5 },
  statLabel: { fontSize: 12, color: COLORS.gray, marginBottom: 3 },
  statValue: { fontSize: 16, fontWeight: '700', color: COLORS.white },
  section: { paddingHorizontal: 20, marginBottom: 24 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.white, marginBottom: 14 },
  catCard: { backgroundColor: COLORS.surface, borderRadius: 14, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border, gap: 10 },
  catHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  catDot: { width: 8, height: 8, borderRadius: 4 },
  catName: { flex: 1, fontSize: 14, fontWeight: '600', color: COLORS.white },
  catPct: { fontSize: 13, color: COLORS.gray, fontWeight: '600' },
  catFooter: { flexDirection: 'row', alignItems: 'center' },
  catSpent: { fontSize: 13, fontWeight: '700', color: COLORS.white },
  catTotal: { fontSize: 13, color: COLORS.gray },
  addBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: COLORS.surface, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: COLORS.border },
  addBtnText: { fontSize: 15, fontWeight: '600', color: COLORS.primary },
});
