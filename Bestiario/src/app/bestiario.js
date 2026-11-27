import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Button,
  Pressable,
  FlatList,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, Stack } from "expo-router";

const API_URL = "https://6afda3422a9c141d36b8ca94.mockapi.io/criaturas";

export default function Bestiario() {
  const [criaturas, setCriaturas] = useState([]);
  const [nomeCriatura, setNomeCriatura] = useState("");
  const [perigoCriatura, setPerigoCriatura] = useState("");
  const [habitatCriatura, setHabitatCriatura] = useState("");
  const [poderCriatura, setPoderCriatura] = useState("");
  const [idEditando, setIdEditando] = useState(0);

  async function buscarCriaturas() {
    const resposta = await fetch(API_URL);
    const dados = await resposta.json();
    setCriaturas(dados);
  }

  async function salvarCriatura() {
    if (idEditando === 0) {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nomeCriatura,
          habitat: habitatCriatura,
          perigo: Number(perigoCriatura),
          poder: poderCriatura,
        }),
      });
    } else {
      await fetch(API_URL + "/" + idEditando, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nomeCriatura,
          habitat: habitatCriatura,
          perigo: Number(perigoCriatura),
          poder: poderCriatura,
        }),
      });

      setIdEditando(0);
    }

    setNomeCriatura("");
    setHabitatCriatura("");
    setPerigoCriatura("");
    setPoderCriatura("");

    buscarCriaturas();
  }

  async function excluir(id) {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    buscarCriaturas();
  }

  async function editar(item) {
    setIdEditando(item.id);
    setNomeCriatura(item.nome);
    setHabitatCriatura(item.habitat);
    setPerigoCriatura(String(item.perigo));
    setPoderCriatura(item.poder);
  }

  useEffect(() => {
    buscarCriaturas();
  }, []);

  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      <Stack.Screen options={{ title: "Meu Bestiário" }} />

      <TextInput
        style={styles.campo}
        value={nomeCriatura}
        onChangeText={setNomeCriatura}
        placeholder="Nome da criatura"
        placeholderTextColor="#78716C"
      />
      <TextInput
        style={styles.campo}
        value={perigoCriatura}
        onChangeText={setPerigoCriatura}
        keyboardType="numeric"
        placeholder="Perigo de 1 a 5"
        placeholderTextColor="#78716C"
      />
      <TextInput
        style={styles.campo}
        value={habitatCriatura}
        onChangeText={setHabitatCriatura}
        placeholder="Habitat da criatura"
        placeholderTextColor="#78716C"
      />
      <TextInput
        style={styles.campo}
        value={poderCriatura}
        onChangeText={setPoderCriatura}
        placeholder="Poder especial (opcional)"
        placeholderTextColor="#78716C"
      />

      <Button title="Salvar criatura" onPress={salvarCriatura} />

      <FlatList
        style={styles.lista}
        data={criaturas}
        renderItem={({ item }) => (
          <View>
            <Text style={styles.item}>
              {item.id} - {item.nome} - {item.habitat} - Perigo: {item.perigo}
            </Text>
            <Button title="Excluir" onPress={() => excluir(item.id)} />
            <Button title="Editar" onPress={() => editar(item)} />
          </View>
        )}
      />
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

  campo: {
    borderWidth: 1,
    borderColor: "#D6C7B2",
    backgroundColor: "#FFFDF9",
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: "#292524",
    marginBottom: 12,
  },

  lista: {
    flex: 1,
    marginTop: 16,
  },

  item: {
    backgroundColor: "#F1F3F6",
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    fontSize: 15,
    color: "#111827",
  },

  botaoSalvar: { 
    backgroundColor: "#B45309", 
    borderRadius: 12, 
    paddingVertical: 14, 
    alignItems: "center", 
    marginTop: 4,
  },

   textoBotaoSalvar: {
    color: "#FFFDF9",
    fontSize: 16,
    fontWeight: "bold",
  },

  acoes: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
  },

  botaoEditar: {
    flex: 1,
    backgroundColor: "#FEF3C7",
    borderWidth: 1,
    borderColor: "#D97706",
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: "center",
  },

  textoBotaoEditar: {
    color: "#B45309",
    fontWeight: "600",
  },

  botaoExcluir: {
    flex: 1,
    backgroundColor: "#FEE2E2",
    borderWidth: 1,
    borderColor: "#DC2626",
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: "center",
  },

  textoBotaoExcluir: {
    color: "#B91C1C",
    fontWeight: "600",
  },
});