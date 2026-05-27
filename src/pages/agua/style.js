import { StyleSheet } from 'react-native';

export default StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    paddingTop: 20,
  },

  cardPrincipal: {
    width: '85%',
    height: '75%',
    backgroundColor: '#BBDEFB',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
  },

  tagObjetivo: {
    backgroundColor: '#4DD0E1',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 12,
  },

  tagFaltam: {
    backgroundColor: '#4DD0E1',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 12,
  },

  textTag: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },

  areaGarrafa: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  garrafaContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  textCenter: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },

  textAgua: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },

  gridBotoes: {
    width: '85%',
    marginTop: 25,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  botao: {
    backgroundColor: '#4DD0E1',
    width: '48%',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  textBotao: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

});