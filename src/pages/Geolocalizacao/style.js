import { StyleSheet, Platform } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
  },

  v1: {
    width: "94%",
    marginBottom: 16,
  },

  tittle: {
    textAlign: "left",
    marginBottom: 8,
    fontSize: 26,
    fontWeight: "650",
    color: "#66E4D6",
  },

  cardG: {
    width: "100%",
    borderWidth: 3,
    borderColor: "#66E4D6",
    borderRadius: 8,
    padding: 30,
    paddingBottom: 50,
    marginTop: 10,
    margin: 10,
    position: "relative",
  },

  input: {
    width: "100%",
    minHeight: 50,
    borderWidth: 3,
    borderColor: "#66E4D6",
    borderRadius: 8,
    fontWeight: "500",
    fontSize: 18,
    color: "#000",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  
  button: {
    backgroundColor: "#66E4D6",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 50,
    position: "absolute",
    bottom: -25,
    right: 12,
    elevation: 5,
  },

  buttonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },

  v2: {
    flex: 1,
    paddingHorizontal: 5,
    paddingTop: 15,
  },

  cardMapa: {
    flex: 1,
    borderWidth: 3,
    borderColor: "#66E4D6",
    borderRadius: 15,
    overflow: "hidden",
    marginBottom: 20,
  },

  map: {
    flex: 1,
  },

  erroText: {
    textAlign: "center",
    color: "#FF6B6B",
    fontWeight: "bold",
    marginBottom: 10,
  },

  carregandoText: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
    color: "#666",
  },
});
