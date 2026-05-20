import { StyleSheet } from "react-native";

export default StyleSheet.create({

container: {
    flex: 1,
    backgroundColor: "#66E4D6", 
    justifyContent: "flex-end", 
  },

  logo: {
    width: 80,
    height: 80,
    marginBottom: 5,
  },

  appName: {
    color: "#fff",
    fontSize: 18,
  },

  card: {
    flex: 1,
    backgroundColor: "#eee",

    justifyContent: "center", 
    alignItems: "center",

    paddingHorizontal: 20,
  },

  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#66E4D6", 
    marginBottom: 30,
    textAlign: "center",
  },

  foto: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#66E4D6", 
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },

  imagem: {
    width: "100%",
    height: "100%",
    borderRadius: 90,
  },

  cameraIcon: {
    position: "absolute",
    bottom: 5,
    right: 5,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 4,
  },

  botao: {
    backgroundColor: "#66E4D6", 
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginBottom: 40,
  },

  botaoText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    width: "90%",
  },

  voltar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#66E4D6",
    justifyContent: "center",
    alignItems: "center",
  },

  proximo: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#66E4D6",
    borderRadius: 30,
    paddingHorizontal: 20,
    height: 55,
    flex: 1,
    marginLeft: 10,
    justifyContent: "space-between",
  },

  pular: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  circulo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },

  seta: {
    color: "#66E4D6",
    fontSize: 18,
    fontWeight: "bold",
  },

  footerRow: {
      marginTop: 16,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: 4
  },

  footerText:{
      color: "#585860"
  },

  footerLink:{
      color: "#00DAC2",
      fontWeight: 600,
  }

});