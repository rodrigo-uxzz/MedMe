import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7F9',
    paddingHorizontal: 16,
  },

  v1: {
    flexDirection: "row",
    gap: 14,
    paddingTop: 16,
    marginBottom: 16,
  },
  v2: {
    flexDirection: "row",
    gap: 14,
    marginBottom: 16,
  },
  v3: {
    flexDirection: "row",
    gap: 14,
    marginBottom: 16,
  },
  v4: {
    flexDirection: "row",
    gap: 14,
    marginBottom: 16,
  },
  v5: {
    flexDirection: "row",
    gap: 14,
    marginBottom: 16,
  },

  coluna: {
    flex: 1,
    gap: 14,
  },

  botao: {
    flex: 1,
    backgroundColor: "#fff",
    borderColor: "#66E4D6",
    borderWidth: 3,
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 8,
    minHeight: 110,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    overflow: 'hidden',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    elevation: 4,
  },

  botaoM: {
    flex: 1,
    backgroundColor: "#fff",
    borderColor: "#66E4D6",
    borderWidth: 3,
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 8,
    minHeight: 234,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    overflow: 'hidden',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    elevation: 4,
  },

  botaoText: {
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 18,
    color: '#3EC9BB',
  },

  botaoPressed: {
    transform: [{ scale: 0.96 }],
    backgroundColor: '#F0FDFB',
    borderColor: '#58c7bc',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    elevation: 1,
  },

  botaoMPressed: {
    transform: [{ scale: 0.96 }],
    backgroundColor: '#F0FDFB',
    borderColor: '#58c7bc',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    elevation: 1,
  },
});