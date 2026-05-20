import React from "react";
import { StatusBar } from "expo-status-bar";
import { Text, View, TextInput, Pressable, FlatList, Image, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "./style";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect } from "react";
import { useState } from "react";
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';


export default function Camera({ route, navigation }) {
    const { nome, email, senha } = route.params || {};
    const [imagem, setImagem] = useState(null);

  const solicitarPermissoes = async () => {
    const camera = await ImagePicker.requestCameraPermissionsAsync();
    const galeria = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (camera.status !== 'granted' || galeria.status !== 'granted') {
      Alert.alert('Permissão negada', 'É necessário permitir acesso à câmera e galeria.');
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
    console.log(resultado.assets)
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
    <View style={styles.container}>
      <View style={styles.v1}>
              {/* CARD */}
            <View style={styles.card}>
                <Text style={styles.titulo}>Foto Perfil</Text>

                {/* FOTO */}
                <Pressable style={styles.foto} onPress={tirarFoto}>
                  {imagem ? (
                    <Image source={{ uri: imagem }} style={styles.imagem} />
                  ) : (
                    <Ionicons name="person-outline" size={80} color="#fff" />
                  )}

                  <View style={styles.cameraIcon}>
                    <Ionicons name="camera" size={30} color="#66E4D6" />
                  </View>
                </Pressable>
              
                {/* BOTÃO */}
                <Pressable style={styles.botao} onPress={escolherDaGaleria}>
                  <Text style={styles.botaoText}>Escolher da Galeria</Text>
                </Pressable>
            </View>

      </View>
      <View style={styles.v2}>

      </View>
      <View style={styles.v3}>

      </View>

      <StatusBar style="auto" />
    </View>
  );
}
