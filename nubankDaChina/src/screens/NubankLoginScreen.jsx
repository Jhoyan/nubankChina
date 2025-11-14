import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function NubankLoginScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#8A05BE" />      
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>nu</Text>
          <View style={styles.badgeContainer}>
            <Text style={styles.badgeText}>Brasil</Text>
          </View>
        </View>

        <View style={styles.middleSection}>
          <Text style={styles.title}>
            Um mundo{'\n'}financeiro sem{'\n'}complexidades
          </Text>
        </View>

        <View style={styles.bottomSection}>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => navigation.navigate('Login')}
            activeOpacity={0.8} // Feedback visual ao pressionar
          >
            <Text style={styles.buttonText}>Entrar na minha conta</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Container principal com o fundo roxo do Nubank
  container: {
    flex: 1,
    backgroundColor: '#8A05BE', // Roxo característico do Nubank
    width: '100%',
  },
  
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
  },

  // Seção do logo
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  logo: {
    fontSize: 48,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -2,
  },

  // Badge "Brasil" ao lado do logo
  badgeContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },

  badgeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },

  // Seção do meio com o texto grande
  middleSection: {
    flex: 1,
    justifyContent: 'center',
    marginTop: -80, // Ajusta pra ficar mais centralizado visualmente
  },

  title: {
    fontSize: 40,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 48,
  },

  // Seção do botão no rodapé
  bottomSection: {
    paddingBottom: 40,
  },

  // Botão roxo vibrante (mais claro que o fundo)
  button: {
    backgroundColor: '#9D25DB', // Roxo mais vibrante que o fundo
    paddingVertical: 18,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    // Sombra pra dar profundidade
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8, // Sombra no Android
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});