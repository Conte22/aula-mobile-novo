import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Inicio() {
  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      <Stack.Screen options={{ title: "Bestiário de Criaturas" }} />

      <View style={styles.cabecalho}>
        <View style={styles.avatar}>
          <Text style={styles.avatarEmoji}>🤠</Text>
        </View>
        <View>
          <Text style={styles.saudacao}>Olá, Explorador 🎒</Text>
          <Text style={styles.subtitulo}>Descubra criaturas fantásticas👣</Text>
        </View>
      </View>

      <View style={styles.cartao}>
        <Text style={styles.cartaoTitulo}>Meu Bestiário🎒</Text>
        <Text style={styles.detalhe}>Cadastre e descubra criaturas👹</Text>
        <Link href="/bestiario" style={styles.link}>
          Explorar criaturas →
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#FBF8F1",
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 20,
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#292524",
    borderWidth: 2,
    borderColor: "#D97706",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  avatarEmoji: {
    fontSize: 34,
    textAlign: "center",
    includeFontPadding: false,
    textAlignVertical: "center",
  },

  saudacao: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#292524",
  },

  subtitulo: {
    fontSize: 14,
    color: "#57534E",
    marginTop: 2,
  },

  cartao: {
    backgroundColor: "#F3EDE0",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    gap: 6,
    borderWidth: 1,
    borderColor: "#D6C7B2",
  },

  cartaoTitulo: {
    fontSize: 16,
    fontWeight: "600",
    color: "#292524",
  },

  detalhe: {
    fontSize: 14,
    color: "#57534E",
  },

  link: {
    fontSize: 15,
    fontWeight: "600",
    color: "#B45309",
    marginTop: 4,
  },
});