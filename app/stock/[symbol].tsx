import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../../constants/theme';
import { investments, lineChartData } from '../../constants/data';
import { LineChart } from '../../components/Charts';

const { width } = Dimensions.get('window');
const TIME_PERIODS = ['1D', '1W', '1M', '3M', '1Y', 'All'];

export default function StockDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { symbol } = useLocalSearchParams<{ symbol: string }>();
  const stock = investments.find((s) => s.symbol === symbol) ?? investments[0];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 60 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={COLORS.white} />
        </TouchableOpacity>
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Text style={styles.stockTitle}>{stock.name}</Text>
          <Text style={styles.stockMeta}>{stock.symbol} · {stock.exchange}</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="settings-outline" size={18} color={COLORS.white} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="notifications-outline" size={18} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Price */}
      <View style={styles.priceSection}>
        <Text style={styles.price}>${stock.price}</Text>
        <View style={[styles.changeBadge, { backgroundColor: COLORS.greenBg }]}>
          <Ionicons name="trending-up" size={14} color={COLORS.green} />
          <Text style={[styles.changeText, { color: COLORS.green }]}>
            {' '}+${stock.priceChange} ({stock.priceChangePct}%) Today
          </Text>
        </View>
      </View>

      {/* Chart */}
      <View style={styles.chartCard}>
        <LineChart data={lineChartData} width={width - 40} height={160} color={COLORS.primary} />
      </View>

      {/* Time Selectors */}
      <View style={styles.timeRow}>
        {TIME_PERIODS.map((p) => (
          <TouchableOpacity key={p} style={[styles.timePill, p === '1M' && styles.timePillActive]}>
            <Text style={[styles.timePillText, p === '1M' && styles.timePillTextActive]}>{p}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Holdings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Your Holding</Text>
        <View style={styles.holdingCard}>
          <View style={styles.holdingRow}>
            <HoldingStat label="Shares" value={String(stock.shares)} />
            <HoldingStat label="Avg Price" value={`$${stock.avgPrice}`} />
          </View>
          <View style={[styles.holdingRow, { marginTop: 16 }]}>
            <HoldingStat label="Market Value" value={`$${stock.marketValue.toLocaleString()}`} />
            <HoldingStat
              label="Total Return"
              value={`+$${stock.totalReturn} (${stock.returnPct}%)`}
              valueColor={COLORS.green}
            />
          </View>
        </View>
      </View>

      {/* Buy / Sell */}
      <View style={styles.tradeRow}>
        <TouchableOpacity style={styles.sellBtn}>
          <Text style={styles.sellText}>Sell</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buyBtn}>
          <LinearGradient colors={['#00C896', '#00A87A']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.buyGrad}>
            <Text style={styles.buyText}>Buy</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

function HoldingStat({ label, value, valueColor }: { label: string; value: string; valueColor?: string }) {
  return (
    <View style={{ flex: 1 }}>
      <Text style={styles.holdingLabel}>{label}</Text>
      <Text style={[styles.holdingValue, valueColor ? { color: valueColor } : {}]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginBottom: 20, gap: 10 },
  backBtn: { width: 40, height: 40, backgroundColor: COLORS.surface, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  stockTitle: { fontSize: 16, fontWeight: '700', color: COLORS.white },
  stockMeta: { fontSize: 12, color: COLORS.gray, marginTop: 2 },
  headerRight: { flexDirection: 'row', gap: 8 },
  iconBtn: { width: 36, height: 36, backgroundColor: COLORS.surface, borderRadius: 10, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  priceSection: { paddingHorizontal: 20, marginBottom: 16 },
  price: { fontSize: 38, fontWeight: '800', color: COLORS.white, marginBottom: 8 },
  changeBadge: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  changeText: { fontSize: 13, fontWeight: '600' },
  chartCard: { paddingHorizontal: 20, marginBottom: 8 },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 28 },
  timePill: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20 },
  timePillActive: { backgroundColor: COLORS.primary },
  timePillText: { fontSize: 12, color: COLORS.gray, fontWeight: '600' },
  timePillTextActive: { color: COLORS.white },
  section: { paddingHorizontal: 20, marginBottom: 24 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.white, marginBottom: 14 },
  holdingCard: { backgroundColor: COLORS.surface, borderRadius: 16, padding: 18, borderWidth: 1, borderColor: COLORS.border },
  holdingRow: { flexDirection: 'row' },
  holdingLabel: { fontSize: 12, color: COLORS.gray, marginBottom: 5 },
  holdingValue: { fontSize: 15, fontWeight: '700', color: COLORS.white },
  tradeRow: { flexDirection: 'row', paddingHorizontal: 20, gap: 14 },
  sellBtn: { flex: 1, paddingVertical: 18, backgroundColor: COLORS.surface, borderRadius: 16, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  sellText: { fontSize: 16, fontWeight: '700', color: COLORS.white },
  buyBtn: { flex: 1, borderRadius: 16, overflow: 'hidden' },
  buyGrad: { paddingVertical: 18, alignItems: 'center' },
  buyText: { fontSize: 16, fontWeight: '700', color: COLORS.white },
});
