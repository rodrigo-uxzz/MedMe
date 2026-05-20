import React from "react";
import { StatusBar } from "expo-status-bar";
import { Text, View, TextInput, Pressable, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "./style";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect } from "react";

export default function Imc() {
  
  const navigation = useNavigation();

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
