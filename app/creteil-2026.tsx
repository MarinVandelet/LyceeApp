import { Stack } from "expo-router";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { lycees } from "../data/lycees";

const addresses = lycees.filter((item) => {
  const isCreteil = item.code_academie === "024";
  const year = new Date(item.date_maj).getFullYear();
  return isCreteil && year === 2026;
});

export default function AdressesCreteil2026Screen() {
  return (
    <SafeAreaView style={styles.safe}>
      <Stack.Screen options={{ title: "Adresses Créteil (MAJ 2026)" }} />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.count}>{addresses.length} lycée(s) trouvé(s)</Text>
        {addresses.map((item) => (
          <View key={item.code_uai} style={styles.card}>
            <Text style={styles.name}>{item.nom_etablissement}</Text>
            <Text style={styles.meta}>{item.adresse_postale}</Text>
            <Text style={styles.meta}>{item.code_postal + " " + item.libelle}</Text>
            <Text style={styles.date}>MAJ: {item.date_maj}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#edf2f7" },
  container: { padding: 16, gap: 12 },
  count: { fontWeight: "700", color: "#1f3551" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    gap: 4,
    borderWidth: 1,
    borderColor: "#d5dee8",
  },
  name: { fontWeight: "700", color: "#0f172a" },
  meta: { color: "#475569" },
  date: { color: "#124170", marginTop: 2, fontWeight: "600" },
});
