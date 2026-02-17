import { Link, Stack } from "expo-router";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

const links = [
  { href: "/prives-paris", label: "Lycées privés sous contrat à Paris" },
  { href: "/academies", label: "Nombre de lycées par académie" },
  { href: "/top-pro", label: "Académie avec le plus de lycées pro" },
  { href: "/creteil-mails", label: "Mails des lycées de Créteil" },
  { href: "/creteil-2026", label: "Adresses à Créteil mises à jour en 2026" },
] as const;

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <Stack.Screen options={{ title: "Accueil" }} />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.title}>LycéeApp</Text>
          <Text style={styles.subtitle}>Exploitation locale de données open data sur les lycées</Text>
        </View>

        <View style={styles.card}>
          {links.map((item) => (
            <Link key={item.href} href={item.href} style={styles.link}>
              {item.label + "  >"}
            </Link>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#edf2f7" },
  container: { padding: 20, gap: 14 },
  hero: {
    backgroundColor: "#124170",
    borderRadius: 14,
    padding: 16,
  },
  title: { fontSize: 28, fontWeight: "800", color: "#ffffff" },
  subtitle: { fontSize: 15, color: "#dbeafe", marginTop: 4 },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: "#cdd8e5",
    shadowColor: "#0f172a",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  link: {
    backgroundColor: "#f8fafc",
    color: "#1f3551",
    fontSize: 15,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    overflow: "hidden",
    fontWeight: "600",
    borderWidth: 1,
    borderColor: "#d5dee8",
  },
});
