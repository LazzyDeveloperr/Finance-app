import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../constants/theme';
import { contacts, bankAccounts } from '../constants/data';

export default function TransferScreen() {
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
        <Text style={styles.title}>Transfer</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* To Label */}
      <View style={styles.section}>
        <Text style={styles.label}>To</Text>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color={COLORS.gray} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search contacts or bank"
            placeholderTextColor={COLORS.gray}
          />
        </View>
      </View>

      {/* Recent Contacts */}
      <View style={styles.section}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 16 }}>
          {contacts.map((c) => (
            <TouchableOpacity key={c.id} style={styles.contactItem}>
              <View style={[styles.contactAvatar, { backgroundColor: c.color }]}>
                <Text style={styles.contactInitials}>{c.initials}</Text>
              </View>
              <Text style={styles.contactName}>{c.name}</Text>
              <Text style={styles.contactNum}>••••{c.number}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Bank Accounts */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Bank Accounts</Text>
        {bankAccounts.map((acc) => (
          <TouchableOpacity key={acc.id} style={styles.bankRow}>
            <View style={[styles.bankAvatar, { backgroundColor: acc.color + '22' }]}>
              <Text style={styles.bankInitials}>{acc.name.split(' ').map(w => w[0]).join('')}</Text>
            </View>
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={styles.bankName}>{acc.name}</Text>
              <Text style={styles.bankNum}>•••• {acc.number}</Text>
            </View>
            <Text style={styles.bankBank}>{acc.bank}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Transfer History */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Transfer History</Text>
          <TouchableOpacity><Text style={styles.seeAll}>See All</Text></TouchableOpacity>
        </View>
        <View style={styles.historyRow}>
          <View style={[styles.bankAvatar, { backgroundColor: COLORS.primary + '22' }]}>
            <Text style={[styles.bankInitials, { color: COLORS.primary }]}>DJ</Text>
          </View>
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={styles.bankName}>Daniel Johnson</Text>
            <Text style={styles.bankNum}>18 May 2024</Text>
          </View>
          <Text style={styles.historyAmount}>-$250.00</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginBottom: 24, gap: 12 },
  backBtn: { width: 40, height: 40, backgroundColor: COLORS.surface, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  title: { flex: 1, fontSize: 20, fontWeight: '700', color: COLORS.white, textAlign: 'center' },
  section: { paddingHorizontal: 20, marginBottom: 24 },
  label: { fontSize: 13, color: COLORS.gray, marginBottom: 10, fontWeight: '500' },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 14, padding: 14, gap: 10, borderWidth: 1, borderColor: COLORS.border },
  searchInput: { flex: 1, fontSize: 14, color: COLORS.white },
  contactItem: { alignItems: 'center', gap: 8 },
  contactAvatar: { width: 54, height: 54, borderRadius: 27, justifyContent: 'center', alignItems: 'center' },
  contactInitials: { fontSize: 16, fontWeight: '700', color: COLORS.white },
  contactName: { fontSize: 12, color: COLORS.white, fontWeight: '500' },
  contactNum: { fontSize: 10, color: COLORS.gray },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: COLORS.white, marginBottom: 14 },
  seeAll: { fontSize: 13, color: COLORS.primary, fontWeight: '500' },
  bankRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  bankAvatar: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  bankInitials: { fontSize: 14, fontWeight: '700', color: COLORS.primary },
  bankName: { fontSize: 14, fontWeight: '600', color: COLORS.white, marginBottom: 3 },
  bankNum: { fontSize: 12, color: COLORS.gray },
  bankBank: { fontSize: 12, color: COLORS.gray },
  historyRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: COLORS.border },
  historyAmount: { fontSize: 14, fontWeight: '700', color: COLORS.red },
});
