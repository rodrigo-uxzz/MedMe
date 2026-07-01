import React from "react";
import { StatusBar } from "expo-status-bar";
import { Text, View, TextInput, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "./style";
import * as Location from "expo-location";
import MapView, { Marker } from "react-native-maps";

export default function Geolocalizacao() {
  const navigation = useNavigation();

  const [localizacao, setLocalizacao] = React.useState(null);
  const [erro, setErro] = React.useState(null);
  const [endereco, setEndereco] = React.useState("");
  const [localBuscado, setLocalBuscado] = React.useState(null);

  const pontos = [
    {
      id: 1,
      latitude: -23.517672,
      longitude: -46.467439,
      titulo: "UBS Jardim Helena",
      descricao: "Unidade Básica de Saúde - Vila Mara",
    },
    {
      id: 2,
      latitude: -23.518,
      longitude: -46.4675,
      titulo: "Farmácia Popular",
      descricao: "Próxima à Estação Jardim Helena",
    },
  ];

  React.useEffect(() => {
    const obterLocalizacao = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        setErro("Permissão para acessar a localização foi negada.");
        return;
      }

      const localAtual = await Location.getCurrentPositionAsync({});
      setLocalizacao(localAtual);
    };

    obterLocalizacao();
  }, []);

  const buscarEndereco = async (endereco) => {
    if (!endereco) {
      alert("Por favor, insira um endereço.");
      return;
    }

    try {
      const resultado = await Location.geocodeAsync(endereco);

      if (resultado.length > 0) {
        const { latitude, longitude } = resultado[0];
        setLocalBuscado({ latitude, longitude });
      } else {
        alert("Endereço não encontrado.");
      }
    } catch (e) {
      console.log("Erro:", e);
      alert("Erro ao buscar o endereço.");
    }
  };

  return (
    <View style={styles.container}>

      <View style={styles.v1}>
        <Text style={styles.tittle}>Encontre um local</Text>
        <View style={styles.cardG}>
          <TextInput
            style={styles.input}
            value={endereco}
            onChangeText={setEndereco}
            placeholder="Digite o endereço"
            placeholderTextColor="#000"
          />
          <Pressable
            onPress={() => buscarEndereco(endereco)}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Buscar</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.v2}>
        <Text style={styles.tittle}>Unidades próximas</Text>

        {erro && <Text style={styles.erroText}>{erro}</Text>}

        {localizacao ? (
          <View style={styles.cardMapa}>
            <MapView
              style={styles.map}
              initialRegion={{
                latitude: localizacao.coords.latitude,
                longitude: localizacao.coords.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
            >
    
              <Marker
                coordinate={{
                  latitude: localizacao.coords.latitude,
                  longitude: localizacao.coords.longitude,
                }}
                title="Sua localização"
                description="Aqui está você agora"
                pinColor="#66E4D6"
              />

              {pontos.map((ponto) => (
                <Marker
                  key={ponto.id}
                  coordinate={{
                    latitude: ponto.latitude,
                    longitude: ponto.longitude,
                  }}
                  title={ponto.titulo}
                  description={ponto.descricao}
                  pinColor="#4CAF50"
                />
              ))}

              {localBuscado && (
                <Marker
                  coordinate={localBuscado}
                  title="Endereço buscado"
                  description={endereco}
                  pinColor="#FF6B6B"
                  onPress={() => setLocalBuscado(null)}
                />
              )}
            </MapView>
          </View>
        ) : (
          <Text style={styles.carregandoText}>Obtendo localização...</Text>
        )}
      </View>

      <StatusBar style="auto" />
    </View>
  );
}