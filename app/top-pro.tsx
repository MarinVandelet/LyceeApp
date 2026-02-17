import { Stack } from "expo-router";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { lycees } from "../data/lycees";

const proByAcademie = lycees
  .filter((item) => item.nature_uai.toLowerCase().includes("professionnel"))
  .reduce<Record<string, number>>((acc, item) => {
    acc[item.academie] = (acc[item.academie] ?? 0) + 1;
    return acc;
  }, {});

const top = Object.entries(proByAcademie).sort((a, b) => b[1] - a[1])[0];

export default function AcademiePlusProScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <Stack.Screen options={{ title: "Académie top lycées pro" }} />
      <View style={styles.container}>
        {top ? (
          <>
            <Text style={styles.title}>{top[0]}</Text>
            <Text style={styles.value}>{top[1]} lycée(s) professionnel(s)</Text>
          </>
        ) : (
          <Text style={styles.empty}>Aucune donnée disponible.</Text>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#edf2f7" },
  container: {
    flex: 1,
    margin: 16,
    backgroundColor: "#fff",
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: "#d5dee8",
  },
  title: { fontSize: 28, fontWeight: "800", color: "#124170" },
  value: { fontSize: 16, fontWeight: "600", color: "#334155" },
  empty: { color: "#64748b" },
});
