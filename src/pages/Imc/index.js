import React, { useState, useEffect } from "react";

import { View, Text, TextInput, Pressable } from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import styles from "./style";

export default function Imc() {
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [resultado, setResultado] = useState("");
  const [classificacao, setClassificacao] = useState("");

  // carregar dados salvos
  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    const pesoSalvo = await AsyncStorage.getItem("peso");
    const alturaSalva = await AsyncStorage.getItem("altura");
    const resultadoSalvo = await AsyncStorage.getItem("resultado");
    const classificacaoSalva = await AsyncStorage.getItem("Classificacao");

    if (classificacaoSalva) setClassificacao(classificacaoSalva);

    if (pesoSalvo) setPeso(pesoSalvo);
    if (alturaSalva) setAltura(alturaSalva);
    if (resultadoSalvo) setResultado(resultadoSalvo);
  }

  async function calcularIMC() {
    const pesoFinal = parseFloat(peso.replace(",", "."));

    const alturaFinal = parseFloat(altura.replace(",", "."));

    const imc = pesoFinal / (alturaFinal * alturaFinal);

    const valorFinal = imc.toFixed(2);

    setResultado(valorFinal);

    let textoClassificacao = "";

    // classificação
    if (imc < 18.5) {
      textoClassificacao = "Muito magro";
    } else if (imc < 25) {
      textoClassificacao = "Peso ideal";
    } else if (imc < 30) {
      textoClassificacao = "Sobrepeso";
    } else if (imc < 35) {
      textoClassificacao = "Obesidade I";
    } else if (imc < 40) {
      textoClassificacao = "Obesidade II";
    } else {
      textoClassificacao = "Obesidade III";
    }

    setClassificacao(textoClassificacao);

    await AsyncStorage.setItem("resultado", valorFinal);

    // salvar no AsyncStorage
    await AsyncStorage.setItem("peso", peso);
    await AsyncStorage.setItem("altura", altura);
    await AsyncStorage.setItem("resultado", valorFinal);
    await AsyncStorage.setItem("Classificacao", textoClassificacao);
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>Calculadora IMC</Text>

        <TextInput
          placeholder="Digite seu peso"
          keyboardType="numeric"
          value={peso}
          onChangeText={setPeso}
          style={styles.input}
        />

        <TextInput
          placeholder="Digite sua altura"
          keyboardType="numeric"
          value={altura}
          onChangeText={(texto) => {
            let valor = texto.replace(/\D/g, "");

            if (valor.length >= 3) {
              valor =
                valor.slice(0, valor.length - 2) +
                "." +
                valor.slice(valor.length - 2);
            }

            setAltura(valor);
          }}
          style={styles.input}
        />
        <Pressable
          onPress={calcularIMC}
          style={({ pressed }) => [
            styles.botao,
            pressed && styles.botaoPressed,
          ]}
        >
          <Text style={styles.botaoText}>Calcular IMC</Text>
        </Pressable>

        <View style={styles.resultadoCard}>
          <Text style={styles.resultadoTitulo}>Seu IMC</Text>

          <Text style={styles.resultado}>{resultado}</Text>
          <Text style={styles.classificacao}>{classificacao}</Text>
        </View>
      </View>
    </View>
  );
}
