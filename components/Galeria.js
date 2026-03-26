import { View, Text, StyleSheet } from 'react-native';

export default function Galeria() {
  return (
    <View style={styles.contenedor}>

      <View style={styles.categoria}>
        <Text style={styles.titulo}>Animales</Text>
        <Text style={styles.contenido}>🐶 🐱 🐸</Text>
      </View>

    
      <View style={styles.categoria}>
        <Text style={styles.titulo}>Comida</Text>
        <Text style={styles.contenido}> 🍕 🍎</Text>
      </View>

      
      <View style={styles.categoria}>
        <Text style={styles.titulo}>Objetos</Text>
        <Text style={styles.contenido}>📱 💻 </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    marginTop: 20,
    width: '100%',
    padding: 10,
  },
  categoria: {
    marginBottom: 15,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  contenido: {
    fontSize: 16,
  },
});