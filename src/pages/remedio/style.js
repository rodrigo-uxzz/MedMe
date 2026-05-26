import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7FA",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
    alignItems: "center",
  },

  card: {
    width: "100%",
    backgroundColor: "transparent",
    borderRadius: 0,
    padding: 0,
    shadowColor: "transparent",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },

  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#0B3E54",
    marginBottom: 8,
  },

  description: {
    fontSize: 14,
    color: "#5D6F7D",
    marginBottom: 22,
    lineHeight: 20,
  },

  photoBox: {
    marginBottom: 28,
    alignItems: "center",
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0B3E54",
    marginBottom: 12,
  },

  foto: {
    width: 180,
    height: 180,
    borderRadius: 20,
    backgroundColor: "#66E4D6",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    overflow: "hidden",
  },

  imagem: {
    width: "100%",
    height: "100%",
  },

  cameraIcon: {
    position: "absolute",
    bottom: 10,
    right: 10,
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 6,
  },

  botao: {
    width: "100%",
    backgroundColor: "#66E4D6",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },

  botaoText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  form: {
    marginTop: 10,
  },

  submitButton: {
    backgroundColor: "#0B3E54",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },

  historyButton: {
    backgroundColor: "#00BFA6",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 12,
  },

  historyButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  submitButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "flex-end",
    alignItems: "stretch",
    paddingTop: 0,
    paddingHorizontal: 0,
    paddingBottom: 20,
  },

  modalContent: {
    width: "100%",
    maxWidth: "100%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    paddingTop: 24,
    paddingHorizontal: 24,
    paddingBottom: 20,
    alignItems: "stretch",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0B3E54",
    marginBottom: 18,
    textAlign: "center",
  },

  modalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  modalLabel: {
    color: "#5D6F7D",
    fontSize: 14,
    fontWeight: "600",
  },

  modalText: {
    color: "#1A2332",
    fontSize: 14,
    textAlign: "right",
    flex: 1,
  },

  confirmButton: {
    backgroundColor: "#0B3E54",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 20,
  },

  confirmButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  cancelButton: {
    marginTop: 12,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#0B3E54",
  },

  cancelButtonText: {
    color: "#0B3E54",
    fontSize: 16,
    fontWeight: "700",
  },

  historyList: {
    maxHeight: 260,
    marginBottom: 16,
  },

  historyListContent: {
    paddingBottom: 8,
  },

  historyItem: {
    backgroundColor: "#F4F7FA",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },

  historyItemTitle: {
    color: "#0B3E54",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 6,
  },

  historyItemText: {
    color: "#5D6F7D",
    fontSize: 14,
    marginBottom: 4,
  },

  input: {
    backgroundColor: "#F4F7FA",
    borderColor: "#D7DADF",
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#1A2332",
    marginBottom: 18,
  },
});
