import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function UserCard() {
  return (
    <View style={styles.card}>
      {/* Aqui entra o código da imagem que você solicitou abaixo */}
      <Image 
        source={{ uri: 'https://via.placeholder.com/150' }} 
        style={styles.image} 
      />
      
      <View style={styles.content}>
        <Text style={styles.name}>Nome do Usuário</Text>
        <Text style={styles.description}>
          Desenvolvedor Mobile apaixonado por criar interfaces incríveis e funcionais usando Expo.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 5, // Sombra para Android
    shadowColor: '#000', // Sombra para iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    margin: 20,
    flexDirection: 'column', // Empilha imagem e texto
  },
  image: {
    width: '100%',
    height: 180,
  },
  content: {
    padding: 15,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20, // Corrigido aqui
  },
  },
);
<Image 
  source={{ uri: 'https://snack-code-uploads.s3.us-west-1.amazonaws.com/~asset/bdd47994531054a03a440f267e912be4' }} 
  style={styles.image} 
/>
