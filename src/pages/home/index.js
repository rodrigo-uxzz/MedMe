import { StatusBar } from "expo-status-bar";
import { Text, View, Image, Pressable, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "./style";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Entypo from '@expo/vector-icons/Entypo';

export default function Home() {
  const navigation = useNavigation();

  const sair = async () => {
    await AsyncStorage.removeItem("@Login");
    navigation.navigate("Login");
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 20 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.v1}>
        <Pressable
          style={({ pressed }) => [
            styles.botaoM,
            pressed && styles.botaoMPressed,
          ]}
          onPress={() => navigation.navigate("Agua")}
        >
          <MaterialCommunityIcons name="cup-water" size={110} color="#66E4D6" />
          <Text style={styles.botaoText}>Água</Text>
        </Pressable>

        <View style={styles.coluna}>
          <Pressable
            style={({ pressed }) => [
              styles.botao,
              pressed && styles.botaoPressed,
            ]}
            onPress={() => navigation.navigate("Vacinas")}
          >
            <MaterialCommunityIcons name="needle" size={45} color="#66E4D6" />
            <Text style={styles.botaoText}>Vacinas</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              styles.botao,
              pressed && styles.botaoPressed,
            ]}
            onPress={() => navigation.navigate("Glicemia")}
          >
            <MaterialCommunityIcons
              name="clipboard-pulse"
              size={45}
              color="#66E4D6"
            />
            <Text style={styles.botaoText}>Glicemia</Text>
          </Pressable>
        </View>
      </View>
      <View style={styles.v2}>
        <Pressable
          style={({ pressed }) => [
            styles.botao,
            pressed && styles.botaoPressed,
          ]}
          onPress={() => navigation.navigate("Frutas")}
        >
          <MaterialCommunityIcons
            name="fruit-cherries"
            size={45}
            color="#66E4D6"
          />
          <Text style={styles.botaoText}>Frutas</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.botao,
            pressed && styles.botaoPressed,
          ]}
        >
          <MaterialCommunityIcons name="water-plus" size={45} color="#66E4D6" />
          <Text style={styles.botaoText}>Sangue</Text>
        </Pressable>
      </View>
      <View style={styles.v3}>
        <View style={styles.coluna}>
          <Pressable
            style={({ pressed }) => [
              styles.botao,
              pressed && styles.botaoPressed,
            ]}
            onPress={() => navigation.navigate("Remedio")}
          >
            <MaterialCommunityIcons name="pill" size={45} color="#66E4D6" />
            <Text style={styles.botaoText}>Remédios</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              styles.botao,
              pressed && styles.botaoPressed,
            ]}
          >
            <MaterialCommunityIcons
              name="heart-pulse"
              size={45}
              color="#66E4D6"
            />
            <Text style={styles.botaoText}>Pressão</Text>
          </Pressable>
        </View>
        <Pressable
          style={({ pressed }) => [
            styles.botaoM,
            pressed && styles.botaoMPressed,
          ]}
        >
          <MaterialCommunityIcons name="allergy" size={110} color="#66E4D6" />
          <Text style={styles.botaoText}>Alergias</Text>
        </Pressable>
      </View>
      <View style={styles.v4}>
        <Pressable
          style={({ pressed }) => [
            styles.botao,
            pressed && styles.botaoPressed,
          ]}
          onPress={() => navigation.navigate("Imc")}
        >
          <MaterialCommunityIcons
            name="scale-bathroom"
            size={45}
            color="#66E4D6"
          />
          <Text style={styles.botaoText}>IMC</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.botao,
            pressed && styles.botaoPressed,
          ]}
          onPress={() => navigation.navigate("Geolocalizacao")}
        >
          <Entypo name="location" size={45} color="#66E4D6" />
          <Text style={styles.botaoText}>Unidades Próximas</Text>
        </Pressable>
      </View>
      <View style={styles.v5}>
        <Pressable
          style={({ pressed }) => [
            styles.botao,
            pressed && styles.botaoPressed,
          ]}
        >
          <MaterialCommunityIcons
            name="meditation"
            size={45}
            color="#66E4D6"
          />
          <Text style={styles.botaoText}>Meditação</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.botao,
            pressed && styles.botaoPressed,
          ]}
          onPress={sair}
        >
          <MaterialCommunityIcons name="logout" size={45} color="#66E4D6" />
          <Text style={styles.botaoText}>Sair</Text>
        </Pressable>
      </View>
      <StatusBar style="auto" />
    </ScrollView>
  );
}