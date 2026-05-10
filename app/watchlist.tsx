import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../constants/theme';
import { investments } from '../constants/data';
import { Sparkline } from '../components/Charts';

const sparkData = [100, 115, 108, 130, 122, 145, 138, 155, 148, 162];

export default function WatchlistScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 16 }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.title}>Watchlist</Text>
        <TouchableOpacity style={styles.addBtn}>
          <Ionicons name="add" size={22} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32, paddingHorizontal: 20 }}>
        {investments.map((inv) => (
          <TouchableOpacity
            key={inv.id}
            style={styles.row}
            onPress={() => router.push({ pathname: '/stock/[symbol]', params: { symbol: inv.symbol } })}
          >
            <View style={[styles.logo, { backgroundColor: inv.color + '22' }]}>
              <Text style={{ fontSize: 20 }}>{inv.logo}</Text>
            </View>
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={styles.name}>{inv.name}</Text>
              <Text style={styles.symbol}>{inv.symbol}</Text>
            </View>
            <View style={{ width: 80, marginRight: 14 }}>
              <Sparkline
                data={sparkData}
                width={80}
                height={36}
                color={inv.change > 0 ? COLORS.green : COLORS.red}
              />
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.price}>${inv.price}</Text>
              <View style={[styles.badge, { backgroundColor: inv.change > 0 ? COLORS.greenBg : COLORS.redBg }]}>
                <Text style={[styles.badgeText, { color: inv.change > 0 ? COLORS.green : COLORS.red }]}>
                  +{inv.change}%
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginBottom: 20, gap: 12 },
  backBtn: { width: 40, height: 40, backgroundColor: COLORS.surface, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  title: { flex: 1, fontSize: 20, fontWeight: '700', color: COLORS.white, textAlign: 'center' },
  addBtn: { width: 40, height: 40, backgroundColor: COLORS.surface, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  logo: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  name: { fontSize: 14, fontWeight: '600', color: COLORS.white, marginBottom: 3 },
  symbol: { fontSize: 12, color: COLORS.gray },
  price: { fontSize: 14, fontWeight: '700', color: COLORS.white, marginBottom: 4 },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  badgeText: { fontSize: 11, fontWeight: '700' },
});
