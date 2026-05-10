import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

export default function LandingScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.appTitle}>FINANCE{'\n'}APP</Text>
        <Text style={styles.subtitle}>Manage. Invest. Grow.{'\n'}All in one place.</Text>
      </View>

      {/* Credit Card */}
      <LinearGradient
        colors={['#4A3896', '#6C5CE7', '#8E7CF8']}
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
            <Text style={styles.cardBalance}>$8,540.00</Text>
          </View>
          <Text style={styles.visaText}>VISA</Text>
        </View>
      </LinearGradient>

      {/* Features */}
      <View style={styles.features}>
        <FeatureItem icon="analytics" color="#6C5CE7" title="Smart Analytics" desc="Track your money" />
        <FeatureItem icon="lock-closed" color="#00C896" title="Secure & Private" desc="Bank-level security" />
        <FeatureItem icon="trending-up" color="#A29BFE" title="Grow Your Wealth" desc="Invest with confidence" />
      </View>

      {/* Get Started */}
      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.85}
        onPress={() => router.replace('/(tabs)')}
      >
        <LinearGradient colors={['#6C5CE7', '#8E7CF8']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.buttonGradient}>
          <Text style={styles.buttonText}>Get Started</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

function FeatureItem({ icon, color, title, desc }: { icon: any; color: string; title: string; desc: string }) {
  return (
    <View style={styles.featureItem}>
      <View style={[styles.featureIcon, { backgroundColor: color + '22' }]}>
        <Ionicons name={icon} size={20} color={color} />
      </View>
      <View>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDesc}>{desc}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, paddingHorizontal: 24, paddingTop: 70, paddingBottom: 40 },
  header: { marginBottom: 36 },
  appTitle: { fontSize: 42, fontWeight: '800', color: COLORS.white, lineHeight: 48, letterSpacing: 1 },
  subtitle: { fontSize: 16, color: COLORS.gray, marginTop: 10, lineHeight: 24 },
  card: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 36,
    height: 190,
    justifyContent: 'space-between',
    shadowColor: '#6C5CE7',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  chip: { width: 42, height: 32, backgroundColor: 'rgba(255,200,100,0.8)', borderRadius: 6 },
  cardNumber: { fontSize: 16, color: 'rgba(255,255,255,0.85)', letterSpacing: 3, fontWeight: '500' },
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  cardLabel: { fontSize: 11, color: 'rgba(255,255,255,0.6)', marginBottom: 4 },
  cardBalance: { fontSize: 22, fontWeight: '700', color: COLORS.white },
  visaText: { fontSize: 26, fontWeight: '800', color: COLORS.white, fontStyle: 'italic' },
  features: { gap: 18, marginBottom: 40 },
  featureItem: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  featureIcon: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  featureTitle: { fontSize: 15, fontWeight: '600', color: COLORS.white },
  featureDesc: { fontSize: 12, color: COLORS.gray, marginTop: 2 },
  button: { borderRadius: 16, overflow: 'hidden' },
  buttonGradient: { paddingVertical: 18, alignItems: 'center', borderRadius: 16 },
  buttonText: { fontSize: 17, fontWeight: '700', color: COLORS.white, letterSpacing: 0.5 },
});
