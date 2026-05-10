import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../../constants/theme';

const menuItems = [
  { icon: 'person-outline', label: 'Personal Information', route: null },
  { icon: 'shield-outline', label: 'Security', route: null },
  { icon: 'card-outline', label: 'Payment Methods', route: null },
  { icon: 'notifications-outline', label: 'Notifications', route: null },
  { icon: 'moon-outline', label: 'Theme', value: 'Dark', route: null },
  { icon: 'help-circle-outline', label: 'Help & Support', route: null },
];

export default function ProfileScreen() {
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
        <Text style={styles.title}>Profile</Text>
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="settings-outline" size={20} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      {/* Profile Info */}
      <View style={styles.profileCard}>
        <View style={styles.avatarWrap}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AJ</Text>
          </View>
        </View>
        <Text style={styles.name}>Alex Johnson</Text>
        <Text style={styles.email}>alex.johnson@email.com</Text>
      </View>

      {/* Account Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account Settings</Text>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.label}
            style={styles.menuRow}
            onPress={() => item.label === 'Theme' ? null : null}
          >
            <View style={styles.menuLeft}>
              <View style={styles.menuIcon}>
                <Ionicons name={item.icon as any} size={20} color={COLORS.primary} />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
            </View>
            <View style={styles.menuRight}>
              {item.value && <Text style={styles.menuValue}>{item.value}</Text>}
              <Ionicons name="chevron-forward" size={18} color={COLORS.gray} />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Budget */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.menuRow} onPress={() => router.push('/budget')}>
          <View style={styles.menuLeft}>
            <View style={styles.menuIcon}>
              <Ionicons name="wallet-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.menuLabel}>Budget</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={COLORS.gray} />
        </TouchableOpacity>
      </View>

      {/* Log Out */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.logoutBtn} onPress={() => router.replace('/')}>
          <Ionicons name="log-out-outline" size={20} color={COLORS.red} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 24 },
  title: { fontSize: 24, fontWeight: '700', color: COLORS.white },
  iconBtn: { width: 40, height: 40, backgroundColor: COLORS.surface, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  profileCard: { alignItems: 'center', paddingBottom: 28, borderBottomWidth: 1, borderBottomColor: COLORS.border, marginHorizontal: 20, marginBottom: 28 },
  avatarWrap: { marginBottom: 14 },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: COLORS.primary + '44' },
  avatarText: { fontSize: 32, fontWeight: '700', color: COLORS.white },
  name: { fontSize: 22, fontWeight: '700', color: COLORS.white, marginBottom: 6 },
  email: { fontSize: 14, color: COLORS.gray },
  section: { paddingHorizontal: 20, marginBottom: 8 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: COLORS.white, marginBottom: 14 },
  menuRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: COLORS.surface, borderRadius: 14, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  menuLeft: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  menuIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: COLORS.primary + '18', justifyContent: 'center', alignItems: 'center' },
  menuLabel: { fontSize: 14, fontWeight: '500', color: COLORS.white },
  menuRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  menuValue: { fontSize: 13, color: COLORS.gray },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: COLORS.redBg, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: COLORS.red + '33' },
  logoutText: { fontSize: 15, fontWeight: '700', color: COLORS.red },
});
