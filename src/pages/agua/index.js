import { StatusBar } from "expo-status-bar";

import {
  Text,
  View,
 Pressable,
  Dimensions,
  Animated,
} from "react-native";

import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import Svg, {
  Path,
  Defs,
  ClipPath,
  Rect,
} from "react-native-svg";

import AsyncStorage from "@react-native-async-storage/async-storage";

import styles from "./style";

const AnimatedRect =
  Animated.createAnimatedComponent(Rect);

const { width } = Dimensions.get("window");

export default function Agua() {

  const [consumido, setConsumido] = useState(0);

  const objetivo = 2000;

  const faltando = objetivo - consumido;

  const porcentagem = consumido / objetivo;

  /* ANIMAÇÃO DA ÁGUA */
  const waterHeight =
    useRef(new Animated.Value(260)).current;

  /* CARREGAR ÁGUA SALVA */
  useEffect(() => {

    carregarAgua();

  }, []);

  /* SALVAR + ANIMAR */
  useEffect(() => {

    salvarAgua();

    Animated.timing(waterHeight, {

      toValue: 260 - (260 * porcentagem),

      duration: 800,

      useNativeDriver: false,

    }).start();

  }, [consumido]);

  /* SALVAR */
  const salvarAgua = async () => {

    try {

      await AsyncStorage.setItem(
        "@agua",
        consumido.toString()
      );

    } catch (error) {

      console.log(error);

    }

  };

  /* CARREGAR */
  const carregarAgua = async () => {

    try {

      const valorSalvo =
        await AsyncStorage.getItem("@agua");

      if (valorSalvo !== null) {

        setConsumido(Number(valorSalvo));

      }

    } catch (error) {

      console.log(error);

    }

  };

  /* ADICIONAR ÁGUA */
  const adicionarAgua = (quantidade) => {

    if (consumido + quantidade <= objetivo) {

      setConsumido(consumido + quantidade);

    }

  };

  return (

    <View style={styles.container}>

      <StatusBar style="light" />

      {/* CARD */}
      <View style={styles.cardPrincipal}>

        {/* OBJETIVO */}
        <View style={styles.tagObjetivo}>

          <Text style={styles.textTag}>
            Objetivo: {objetivo}ml
          </Text>

        </View>

        {/* GARRAFA */}
        <View style={styles.areaGarrafa}>

          <View style={styles.garrafaContainer}>

            <Svg
              width={width * 0.60}
              height={320}
              viewBox="0 0 200 320"
            >

              {/* MÁSCARA */}
              <Defs>

                <ClipPath id="clip">

                  <Path
                    d="
                      M75 10
                      L125 10
                      L125 55
                      C125 70 150 80 150 120
                      L150 280
                      C150 300 135 310 100 310
                      C65 310 50 300 50 280
                      L50 120
                      C50 80 75 70 75 55
                      Z
                    "
                  />

                </ClipPath>

              </Defs>

              {/* ÁGUA */}
              <AnimatedRect

                y={waterHeight}

                x="0"

                width="200"

                height="320"

                fill="#36CFFF"

                clipPath="url(#clip)"

              />

              {/* BORDA */}
              <Path
                d="
                  M75 10
                  L125 10
                  L125 55
                  C125 70 150 80 150 120
                  L150 280
                  C150 300 135 310 100 310
                  C65 310 50 300 50 280
                  L50 120
                  C50 80 75 70 75 55
                  Z
                "

                stroke="white"

                strokeWidth="8"

                fill="transparent"
              />

            </Svg>

            {/* TEXTO CENTRAL */}
            <View style={styles.textCenter}>

              <Text style={styles.textAgua}>
                {consumido}ml
              </Text>

            </View>

          </View>

        </View>

        {/* FALTANDO */}
        <View style={styles.tagFaltam}>

          <Text style={styles.textTag}>
            Faltam:
            {" "}
            {faltando > 0 ? faltando : 0}
            ml
          </Text>

        </View>

      </View>

      {/* BOTÕES */}
      <View style={styles.gridBotoes}>

        <View style={styles.row}>

          <Pressable
            style={styles.botao}
            onPress={() => adicionarAgua(100)}
          >

            <Text style={styles.textBotao}>
              +100ml
            </Text>

          </Pressable>

          <Pressable
            style={styles.botao}
            onPress={() => adicionarAgua(200)}
          >

            <Text style={styles.textBotao}>
              +200ml
            </Text>

          </Pressable>

        </View>

        <View style={styles.row}>

          <Pressable
            style={styles.botao}
            onPress={() => adicionarAgua(500)}
          >

            <Text style={styles.textBotao}>
              +500ml
            </Text>

          </Pressable>

          <Pressable
            style={styles.botao}
            onPress={() => adicionarAgua(1000)}
          >

            <Text style={styles.textBotao}>
              +1000ml
            </Text>

          </Pressable>

        </View>

      </View>

    </View>

  );
}