import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7FA",
    justifyContent: "center",
    padding: 20,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 25,
    padding: 25,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#0B3E54",
    textAlign: "center",
    marginBottom: 25,
  },

  input: {
    backgroundColor: "#F4F7FA",
    borderColor: "#66E4D6",
    borderWidth: 2,
    borderRadius: 18,

    paddingVertical: 15,
    paddingHorizontal: 18,

    fontSize: 18,
    color: "#1A2332",

    marginBottom: 18,
  },

  botao: {
    backgroundColor: "#66E4D6",

    borderRadius: 20,

    paddingVertical: 16,

    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,

    marginTop: 10,
  },

  botaoPressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.9,
  },

  botaoText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },

  resultadoCard: {
    backgroundColor: "#0B3E54",

    marginTop: 25,

    borderRadius: 20,

    paddingVertical: 20,

    alignItems: "center",
  },

  resultadoTitulo: {
    color: "#fff",
    fontSize: 18,
    marginBottom: 8,
  },

  classificacao: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginTop: 8,
  },

  resultado: {
    color: "#66E4D6",
    fontSize: 40,
    fontWeight: "bold",
  },
});
