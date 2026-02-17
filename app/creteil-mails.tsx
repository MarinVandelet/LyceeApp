import { Stack } from "expo-router";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { lycees } from "../data/lycees";

const mails = lycees
  .filter((item) => item.code_academie === "024")
  .map((item) => ({ nom: item.nom_etablissement, mail: item.mail }))
  .filter((item) => !!item.mail);

export default function MailsCreteilScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <Stack.Screen options={{ title: "Mails - Académie de Créteil" }} />
      <ScrollView contentContainerStyle={styles.container}>
        {mails.map((item) => (
          <View key={item.nom} style={styles.card}>
            <Text style={styles.nom}>{item.nom}</Text>
            <Text style={styles.mail}>{item.mail}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#edf2f7" },
  container: { padding: 16, gap: 12 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    gap: 6,
    borderWidth: 1,
    borderColor: "#d5dee8",
  },
  nom: { fontWeight: "700", color: "#0f172a" },
  mail: { color: "#124170" },
});
