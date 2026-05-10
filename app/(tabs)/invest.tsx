import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../../constants/theme';
import { investments, portfolioChartData } from '../../constants/data';
import { LineChart, Sparkline } from '../../components/Charts';

const { width } = Dimensions.get('window');
const TIME_PERIODS = ['1D', '1W', '1M', '3M', '1Y', 'All'];
const sparkData = [100, 120, 110, 140, 130, 155, 148, 165];

export default function InvestScreen() {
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
        <Text style={styles.title}>Invest</Text>
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="copy-outline" size={20} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      {/* Portfolio Summary */}
      <View style={styles.portfolioCard}>
        <Text style={styles.portfolioLabel}>Total Portfolio Value</Text>
        <Text style={styles.portfolioValue}>$15,680.45</Text>
        <View style={styles.changeRow}>
          <Ionicons name="trending-up" size={14} color={COLORS.green} />
          <Text style={styles.changeText}> +$1,250.45 (8.44%)</Text>
        </View>

        {/* Chart */}
        <View style={{ marginTop: 16, marginBottom: 8, overflow: 'hidden' }}>
          <LineChart data={portfolioChartData} width={width - 80} height={120} color={COLORS.primary} />
        </View>

        {/* Time Selectors */}
        <View style={styles.timeRow}>
          {TIME_PERIODS.map((p) => (
            <TouchableOpacity key={p} style={[styles.timePill, p === '1M' && styles.timePillActive]}>
              <Text style={[styles.timePillText, p === '1M' && styles.timePillTextActive]}>{p}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* My Investments */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Investments</Text>
          <TouchableOpacity onPress={() => router.push('/watchlist')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        {investments.slice(0, 5).map((inv) => (
          <TouchableOpacity
            key={inv.id}
            style={styles.invRow}
            onPress={() => router.push({ pathname: '/stock/[symbol]', params: { symbol: inv.symbol } })}
          >
            <View style={[styles.invLogo, { backgroundColor: inv.color + '22' }]}>
              <Text style={{ fontSize: 20 }}>{inv.logo}</Text>
            </View>
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={styles.invName}>{inv.name}</Text>
              <Text style={styles.invSymbol}>{inv.symbol}</Text>
            </View>
            <View style={{ width: 70, marginRight: 14 }}>
              <Sparkline
                data={sparkData}
                width={70}
                height={32}
                color={inv.change > 0 ? COLORS.green : COLORS.red}
              />
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.invValue}>${inv.value.toLocaleString('en', { minimumFractionDigits: 2 })}</Text>
              <View style={[styles.changeBadge, { backgroundColor: inv.change > 0 ? COLORS.greenBg : COLORS.redBg }]}>
                <Text style={[styles.changeBadgeText, { color: inv.change > 0 ? COLORS.green : COLORS.red }]}>
                  +{inv.change}%
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 20 },
  title: { fontSize: 24, fontWeight: '700', color: COLORS.white },
  iconBtn: { width: 40, height: 40, backgroundColor: COLORS.surface, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  portfolioCard: { marginHorizontal: 20, backgroundColor: COLORS.surface, borderRadius: 20, padding: 20, marginBottom: 24, borderWidth: 1, borderColor: COLORS.border },
  portfolioLabel: { fontSize: 13, color: COLORS.gray, marginBottom: 6 },
  portfolioValue: { fontSize: 32, fontWeight: '800', color: COLORS.white },
  changeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  changeText: { fontSize: 13, color: COLORS.green, fontWeight: '600' },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  timePill: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  timePillActive: { backgroundColor: COLORS.primary },
  timePillText: { fontSize: 12, color: COLORS.gray, fontWeight: '600' },
  timePillTextActive: { color: COLORS.white },
  section: { paddingHorizontal: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.white },
  seeAll: { fontSize: 13, color: COLORS.primary, fontWeight: '500' },
  invRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  invLogo: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  invName: { fontSize: 14, fontWeight: '600', color: COLORS.white, marginBottom: 3 },
  invSymbol: { fontSize: 12, color: COLORS.gray },
  invValue: { fontSize: 14, fontWeight: '700', color: COLORS.white, marginBottom: 4 },
  changeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  changeBadgeText: { fontSize: 11, fontWeight: '700' },
});
