import { Stack } from "expo-router";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { lycees } from "../data/lycees";

const counts = Object.entries(
  lycees.reduce<Record<string, number>>((acc, item) => {
    acc[item.academie] = (acc[item.academie] ?? 0) + 1;
    return acc;
  }, {}),
)
  .map(([academie, total]) => ({ academie, total }))
  .sort((a, b) => b.total - a.total);

export default function NombreParAcademieScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <Stack.Screen options={{ title: "Nombre par académie" }} />
      <ScrollView contentContainerStyle={styles.container}>
        {counts.map((line) => (
          <View key={line.academie} style={styles.row}>
            <Text style={styles.label}>{line.academie}</Text>
            <Text style={styles.value}>{line.total}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#edf2f7" },
  container: { padding: 16, gap: 10 },
  row: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#d5dee8",
  },
  label: { fontWeight: "600", color: "#0f172a" },
  value: { fontWeight: "800", color: "#124170" },
});
