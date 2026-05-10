import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../constants/theme';

const PRESETS = [100, 500, 1000, 2000];

const paymentSources = [
  { id: '1', name: 'Visa Card', number: '9876', type: 'visa', color: '#6C5CE7', balance: 2471 },
  { id: '2', name: 'Mastercard', number: '5432', type: 'mc', color: '#FF4757', balance: 1250 },
  { id: '3', name: 'Bank Account', number: '6677', type: 'bank', color: '#00C896', balance: 5430 },
];

export default function AddMoneyScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedAmount, setSelectedAmount] = useState(1000);
  const [selectedSource, setSelectedSource] = useState('1');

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
        <Text style={styles.title}>Add Money</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Amount */}
      <View style={styles.amountSection}>
        <Text style={styles.amountLabel}>Amount</Text>
        <Text style={styles.amountValue}>${selectedAmount.toLocaleString()}</Text>
        <View style={styles.presetsRow}>
          {PRESETS.map((p) => (
            <TouchableOpacity
              key={p}
              style={[styles.preset, selectedAmount === p && styles.presetActive]}
              onPress={() => setSelectedAmount(p)}
            >
              <Text style={[styles.presetText, selectedAmount === p && styles.presetTextActive]}>${p.toLocaleString()}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* From */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>From</Text>
        {paymentSources.map((src) => (
          <TouchableOpacity key={src.id} style={styles.sourceRow} onPress={() => setSelectedSource(src.id)}>
            <View style={[styles.sourceIcon, { backgroundColor: src.color + '22' }]}>
              <Ionicons
                name={src.type === 'bank' ? 'business-outline' : 'card-outline'}
                size={20}
                color={src.color}
              />
            </View>
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={styles.sourceName}>{src.name}</Text>
              <Text style={styles.sourceNum}>•••• {src.number}</Text>
            </View>
            <View style={[styles.radio, selectedSource === src.id && styles.radioActive]}>
              {selectedSource === src.id && <View style={styles.radioDot} />}
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Add Money Button */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.addBtn}>
          <LinearGradient colors={['#6C5CE7', '#8E7CF8']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.addBtnGrad}>
            <Text style={styles.addBtnText}>Add Money</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Recent Adds */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Adds</Text>
          <TouchableOpacity><Text style={styles.seeAll}>See All</Text></TouchableOpacity>
        </View>
        <View style={styles.recentRow}>
          <View style={[styles.sourceIcon, { backgroundColor: COLORS.primary + '22' }]}>
            <Ionicons name="card-outline" size={20} color={COLORS.primary} />
          </View>
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={styles.sourceName}>From Visa •••• 9876</Text>
            <Text style={styles.sourceNum}>18 May 2024</Text>
          </View>
          <Text style={styles.recentAmount}>+$1,000.00</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginBottom: 32, gap: 12 },
  backBtn: { width: 40, height: 40, backgroundColor: COLORS.surface, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  title: { flex: 1, fontSize: 20, fontWeight: '700', color: COLORS.white, textAlign: 'center' },
  amountSection: { paddingHorizontal: 20, marginBottom: 32 },
  amountLabel: { fontSize: 13, color: COLORS.gray, marginBottom: 10 },
  amountValue: { fontSize: 42, fontWeight: '800', color: COLORS.white, marginBottom: 20 },
  presetsRow: { flexDirection: 'row', gap: 10 },
  preset: { flex: 1, paddingVertical: 12, backgroundColor: COLORS.surface, borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  presetActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  presetText: { fontSize: 14, fontWeight: '600', color: COLORS.gray },
  presetTextActive: { color: COLORS.white },
  section: { paddingHorizontal: 20, marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: COLORS.white, marginBottom: 14 },
  seeAll: { fontSize: 13, color: COLORS.primary, fontWeight: '500' },
  sourceRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  sourceIcon: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  sourceName: { fontSize: 14, fontWeight: '600', color: COLORS.white, marginBottom: 3 },
  sourceNum: { fontSize: 12, color: COLORS.gray },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: COLORS.gray, justifyContent: 'center', alignItems: 'center' },
  radioActive: { borderColor: COLORS.primary },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.primary },
  addBtn: { borderRadius: 16, overflow: 'hidden' },
  addBtnGrad: { paddingVertical: 18, alignItems: 'center', borderRadius: 16 },
  addBtnText: { fontSize: 16, fontWeight: '700', color: COLORS.white },
  recentRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: COLORS.border },
  recentAmount: { fontSize: 14, fontWeight: '700', color: COLORS.green },
});
