import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../../constants/theme';
import { cardTransactions } from '../../constants/data';

const cardActions = [
  { icon: 'lock-closed-outline', label: 'Lock Card' },
  { icon: 'snow-outline', label: 'Freeze' },
  { icon: 'speedometer-outline', label: 'Limit' },
  { icon: 'ellipsis-horizontal', label: 'More' },
];

export default function CardsScreen() {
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
        <Text style={styles.title}>My Cards</Text>
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="add" size={22} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      {/* Card Visual */}
      <LinearGradient
        colors={['#3D2D8A', '#6C5CE7', '#9B8BF8']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.cardTop}>
          <View style={styles.chip} />
          <Ionicons name="wifi-outline" size={24} color="rgba(255,255,255,0.7)" style={{ transform: [{ rotate: '90deg' }] }} />
        </View>
        <Text style={styles.cardNumber}>•••• •••• •••• 9876</Text>
        <View style={styles.cardBottom}>
          <View>
            <Text style={styles.cardLabel}>Card Balance</Text>
            <Text style={styles.cardBalance}>$2,471.00</Text>
          </View>
          <Text style={styles.visaText}>VISA</Text>
        </View>
      </LinearGradient>

      {/* Card Actions */}
      <View style={styles.actionsRow}>
        {cardActions.map((a) => (
          <TouchableOpacity key={a.label} style={styles.actionItem}>
            <View style={styles.actionIcon}>
              <Ionicons name={a.icon as any} size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.actionLabel}>{a.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Recent Transactions */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          <TouchableOpacity><Text style={styles.seeAll}>See All</Text></TouchableOpacity>
        </View>
        {cardTransactions.map((tx) => (
          <View key={tx.id} style={styles.txRow}>
            <View style={styles.txIcon}>
              <Text style={{ fontSize: 20 }}>{tx.icon}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.txName}>{tx.name}</Text>
              <Text style={styles.txCategory}>{tx.category}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.txAmount}>{tx.amount < 0 ? '-' : '+'}${Math.abs(tx.amount).toFixed(2)}</Text>
              <Text style={styles.txDate}>{tx.date}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Card Benefits */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Card Benefits</Text>
        <LinearGradient colors={['#1A1B2E', '#12131F']} style={styles.benefitsCard}>
          <View style={styles.benefitsRow}>
            <View style={[styles.benefitIcon, { backgroundColor: COLORS.primary + '22' }]}>
              <Ionicons name="gift-outline" size={20} color={COLORS.primary} />
            </View>
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={styles.benefitTitle}>Get exclusive offers and cashback</Text>
              <Text style={styles.benefitSub}>Up to 5% cashback on all transactions</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.gray} />
          </View>
        </LinearGradient>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 20 },
  title: { fontSize: 24, fontWeight: '700', color: COLORS.white },
  iconBtn: { width: 40, height: 40, backgroundColor: COLORS.surface, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  card: {
    marginHorizontal: 20,
    borderRadius: 22,
    padding: 24,
    height: 196,
    justifyContent: 'space-between',
    marginBottom: 24,
    shadowColor: '#6C5CE7',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.45,
    shadowRadius: 20,
    elevation: 12,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  chip: { width: 44, height: 34, backgroundColor: 'rgba(255,200,100,0.8)', borderRadius: 6 },
  cardNumber: { fontSize: 16, color: 'rgba(255,255,255,0.85)', letterSpacing: 3, fontWeight: '500' },
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  cardLabel: { fontSize: 11, color: 'rgba(255,255,255,0.6)', marginBottom: 4 },
  cardBalance: { fontSize: 22, fontWeight: '700', color: COLORS.white },
  visaText: { fontSize: 26, fontWeight: '800', color: COLORS.white, fontStyle: 'italic' },
  actionsRow: { flexDirection: 'row', justifyContent: 'space-around', paddingHorizontal: 20, marginBottom: 28 },
  actionItem: { alignItems: 'center', gap: 8 },
  actionIcon: { width: 54, height: 54, backgroundColor: COLORS.surface, borderRadius: 16, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  actionLabel: { fontSize: 11, color: COLORS.gray, textAlign: 'center' },
  section: { paddingHorizontal: 20, marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.white, marginBottom: 14 },
  seeAll: { fontSize: 13, color: COLORS.primary, fontWeight: '500' },
  txRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  txIcon: { width: 44, height: 44, borderRadius: 12, backgroundColor: COLORS.card, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  txName: { fontSize: 14, fontWeight: '600', color: COLORS.white, marginBottom: 3 },
  txCategory: { fontSize: 12, color: COLORS.gray },
  txAmount: { fontSize: 14, fontWeight: '700', color: COLORS.red, marginBottom: 3 },
  txDate: { fontSize: 11, color: COLORS.gray },
  benefitsCard: { borderRadius: 16, padding: 16, borderWidth: 1, borderColor: COLORS.border },
  benefitsRow: { flexDirection: 'row', alignItems: 'center' },
  benefitIcon: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  benefitTitle: { fontSize: 13, fontWeight: '600', color: COLORS.white, marginBottom: 4 },
  benefitSub: { fontSize: 12, color: COLORS.gray },
});
