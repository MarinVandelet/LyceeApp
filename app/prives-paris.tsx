import { Stack } from "expo-router";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { lycees } from "../data/lycees";

const result = lycees.filter(
  (item) => item.dep === "75" && (item.contrat_etablissement ?? "").toLowerCase().includes("sous contrat"),
);

export default function LyceesPrivesParisScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <Stack.Screen options={{ title: "Privés sous contrat - Paris" }} />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.count}>{result.length} lycée(s)</Text>
        {result.map((lycee) => (
          <View key={lycee.code_uai} style={styles.card}>
            <Text style={styles.name}>{lycee.nom_etablissement}</Text>
            <Text style={styles.meta}>{lycee.adresse_postale}</Text>
            <Text style={styles.meta}>{lycee.code_postal + " " + lycee.libelle}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#edf2f7" },
  container: { padding: 16, gap: 12 },
  count: { fontSize: 15, fontWeight: "700", color: "#1f3551" },
  card: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    gap: 4,
    borderWidth: 1,
    borderColor: "#d5dee8",
  },
  name: { fontWeight: "700", color: "#0f172a" },
  meta: { color: "#475569" },
});
