import React, { useState, useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import {
  Text,
  View,
  TextInput,
  Pressable,
  ScrollView,
  Image,
  Alert,
  Modal,
} from "react-native";
import styles from "./style";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import * as Notifications from "expo-notifications";
import { Audio } from "expo-av";

export default function Remedio({ route }) {
  const [imagem, setImagem] = useState(null);
  const [nomeRemedio, setNomeRemedio] = useState("");
  const [dosagem, setDosagem] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [horario, setHorario] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [historyModalVisible, setHistoryModalVisible] = useState(false);
  const [history, setHistory] = useState([]);

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });

  useEffect(() => {
    pedirPermissaoNotificacao();
  }, []);

  const pedirPermissaoNotificacao = async () => {
    const { status } = await Notifications.requestPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Permissão negada", "Ative as notificações.");
    }
  };

  const tocarSom = async () => {
    const { sound } = await Audio.Sound.createAsync(
      require("../../../assets/sounds/sound-effect-file-ring-mp3.mp3"),
    );

    await sound.playAsync();
  };

  const agendarNotificacao = async (nome, horarioRemedio) => {
    const [hora, minuto] = horarioRemedio.split(":");

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Hora do remédio 💊",
        body: `Tomar ${nome}`,
        sound: true,
      },

      trigger: {
        hour: parseInt(hora),
        minute: parseInt(minuto),
        repeats: true,
      },
    });
  };

  const handleConfirm = async () => {
    const entry = {
      id: Date.now().toString(),
      imagem,
      nomeRemedio,
      dosagem,
      quantidade,
      horario,
    };

    setHistory((prev) => [entry, ...prev]);

    // tocar som
    await tocarSom();

    // notificação
    await agendarNotificacao(nomeRemedio, horario);

    setModalVisible(false);

    resetForm();

    Alert.alert("Confirmado", "Medicamento cadastrado.");
  };

  const formatarHorario = (texto) => {
    const numeros = texto.replace(/\D/g, "");

    if (numeros.length <= 2) {
      return numeros;
    }

    return `${numeros.slice(0, 2)}:${numeros.slice(2, 4)}`;
  };

  const resetForm = () => {
    setImagem(null);
    setNomeRemedio("");
    setDosagem("");
    setQuantidade("");
    setHorario("");
  };

  const solicitarPermissoes = async () => {
    const camera = await ImagePicker.requestCameraPermissionsAsync();
    const galeria = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (camera.status !== "granted" || galeria.status !== "granted") {
      Alert.alert(
        "Permissão negada",
        "É necessário permitir acesso à câmera e galeria.",
      );
      return false;
    }

    return true;
  };

  const tirarFoto = async () => {
    const permissoes = await solicitarPermissoes();
    if (!permissoes) return;

    const resultado = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!resultado.canceled) {
      setImagem(resultado.assets[0].uri);
    }
  };

  const escolherDaGaleria = async () => {
    const permissoes = await solicitarPermissoes();
    if (!permissoes) return;

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!resultado.canceled) {
      setImagem(resultado.assets[0].uri);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.titulo}>Remédio</Text>
        <Text style={styles.description}>
          Adicione a foto do comprimido ou embalagem e preencha os dados do
          horário.
        </Text>

        <View style={styles.photoBox}>
          <Text style={styles.sectionTitle}>Foto do remédio</Text>
          <Pressable style={styles.foto} onPress={tirarFoto}>
            {imagem ? (
              <Image source={{ uri: imagem }} style={styles.imagem} />
            ) : (
              <Ionicons name="camera-outline" size={60} color="#fff" />
            )}
            <View style={styles.cameraIcon}>
              <Ionicons name="camera" size={22} color="#66E4D6" />
            </View>
          </Pressable>
          <Pressable style={styles.botao} onPress={escolherDaGaleria}>
            <Text style={styles.botaoText}>Escolher da galeria</Text>
          </Pressable>
        </View>

        <View style={styles.form}>
          <Text style={styles.sectionTitle}>Nome</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Paracetamol"
            placeholderTextColor="#9EA3B0"
            value={nomeRemedio}
            onChangeText={setNomeRemedio}
          />

          <Text style={styles.sectionTitle}>Dosagem</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 500mg"
            placeholderTextColor="#9EA3B0"
            value={dosagem}
            onChangeText={setDosagem}
          />

          <Text style={styles.sectionTitle}>Quantidade</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 2 comprimidos"
            placeholderTextColor="#9EA3B0"
            value={quantidade}
            onChangeText={setQuantidade}
          />

          <Text style={styles.sectionTitle}>Hora do dia</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 08:00"
            placeholderTextColor="#9EA3B0"
            value={horario}
            keyboardType="numeric"
            maxLength={5}
            onChangeText={(text) => setHorario(formatarHorario(text))}
          />

          <Pressable
            style={styles.submitButton}
            onPress={() => setModalVisible(true)}
          >
            <Text style={styles.submitButtonText}>Cadastrar</Text>
          </Pressable>

          <Pressable
            style={styles.historyButton}
            onPress={() => setHistoryModalVisible(true)}
          >
            <Text style={styles.historyButtonText}>Histórico de cadastros</Text>
          </Pressable>
        </View>
      </View>

      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Confirmar cadastro</Text>
            <View style={styles.modalRow}>
              <Text style={styles.modalLabel}>Nome:</Text>
              <Text style={styles.modalText}>{nomeRemedio || "-"}</Text>
            </View>
            <View style={styles.modalRow}>
              <Text style={styles.modalLabel}>Dosagem:</Text>
              <Text style={styles.modalText}>{dosagem || "-"}</Text>
            </View>
            <View style={styles.modalRow}>
              <Text style={styles.modalLabel}>Quantidade:</Text>
              <Text style={styles.modalText}>{quantidade || "-"}</Text>
            </View>
            <View style={styles.modalRow}>
              <Text style={styles.modalLabel}>Hora:</Text>
              <Text style={styles.modalText}>{horario || "-"}</Text>
            </View>
            <View style={styles.modalRow}>
              <Text style={styles.modalLabel}>Foto:</Text>
              <Text style={styles.modalText}>
                {imagem ? "Selecionada" : "Não selecionada"}
              </Text>
            </View>

            <Pressable style={styles.confirmButton} onPress={handleConfirm}>
              <Text style={styles.confirmButtonText}>Confirmar</Text>
            </Pressable>

            <Pressable
              style={styles.cancelButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.cancelButtonText}>Voltar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Modal visible={historyModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Histórico de cadastros</Text>
            {history.length === 0 ? (
              <Text style={styles.modalText}>Nenhum cadastro ainda.</Text>
            ) : (
              <ScrollView
                style={styles.historyList}
                contentContainerStyle={styles.historyListContent}
              >
                {history.map((item) => (
                  <View style={styles.historyItem} key={item.id}>
                    <Text style={styles.historyItemTitle}>
                      {item.nomeRemedio || "Sem nome"}
                    </Text>
                    <Text style={styles.historyItemText}>
                      Dosagem: {item.dosagem || "-"}
                    </Text>
                    <Text style={styles.historyItemText}>
                      Quantidade: {item.quantidade || "-"}
                    </Text>
                    <Text style={styles.historyItemText}>
                      Hora: {item.horario || "-"}
                    </Text>
                  </View>
                ))}
              </ScrollView>
            )}
            <Pressable
              style={styles.cancelButton}
              onPress={() => setHistoryModalVisible(false)}
            >
              <Text style={styles.cancelButtonText}>Fechar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <StatusBar style="auto" />
    </ScrollView>
  );
}
