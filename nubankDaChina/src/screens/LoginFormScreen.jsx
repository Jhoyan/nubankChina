// LoginFormScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
  ActivityIndicator,
} from 'react-native';

export default function LoginFormScreen({ navigation }) {
  // Estados pra controlar os inputs
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [emailError, setEmailError] = useState('');
  const [senhaError, setSenhaError] = useState('');
  const [loading, setLoading] = useState(false);

  // Regex pra validar email (básico mas eficiente)
  const validarEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  // Valida email quando o usuário sai do campo
  const handleEmailBlur = () => {
    if (email.trim() === '') {
      setEmailError('');
      return;
    }
    
    if (!validarEmail(email)) {
      setEmailError('Email inválido');
    } else {
      setEmailError('');
    }
  };

  // Valida senha (mínimo 4 caracteres pra exemplo)
  const handleSenhaBlur = () => {
    if (senha.trim() === '') {
      setSenhaError('');
      return;
    }
    
    if (senha.length < 4) {
      setSenhaError('Senha muito curta');
    } else {
      setSenhaError('');
    }
  };

  // Verifica se o formulário está válido pra habilitar o botão
  const isFormValid = () => {
    return (
      email.trim() !== '' &&
      senha.trim() !== '' &&
      validarEmail(email) &&
      senha.length >= 4 &&
      emailError === '' &&
      senhaError === ''
    );
  };

  const handleLogin = async () => {
    if (!isFormValid()) {
      setEmailError(!validarEmail(email) ? 'Email inválido' : '');
      setSenhaError(senha.length < 4 ? 'Senha muito curta' : '');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          password: senha,
        }),
      });

      const data = await response.json();

      if (response.ok) {

        console.log('Login OK:', data);
        Alert.alert('Sucesso!', 'Login realizado com sucesso!');
        
        // Redireciona para a tela de rota privada
        // nome da rota cadastrado em App.js: 'chamarRotaPrivada'
        try {
          navigation.navigate('chamarRotaPrivada');
        } catch (err) {
          console.warn('Navegação não disponível:', err);
        }

        // Aqui você pode também:
        // 1. Salvar o token no AsyncStorage
        // 2. Atualizar o contexto de autenticação
        
      } else {
        // Erro da API (credenciais inválidas, etc)
        throw new Error(data.message || 'Email ou senha inválidos');
      }

    } catch (error) {
      // Trata erros de rede ou da API
      console.error('Erro no login:', error);
      Alert.alert(
        'Erro no login',
        error.message || 'Verifique sua conexão e tente novamente'
      );
      
      // Marca os campos como inválidos
      setEmailError('Email ou senha inválidos');
      setSenhaError('Email ou senha inválidos');
      
    } finally {
      setLoading(false);
    }
  };

  const handleEsqueciSenha = () => {
    console.log('Esqueci minha senha clicado');
    // Aqui você vai navegar pra tela de recuperação de senha
    Alert.alert('Recuperar senha', 'Funcionalidade em desenvolvimento');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#8A05BE" />
      
      <View style={styles.content}>
        {/* Card branco com o formulário */}
        <View style={styles.card}>
          <Text style={styles.title}>Faça seu login</Text>

          {/* Campo de Email */}
          <View style={styles.inputContainer}>
            <TextInput
              style={[
                styles.input,
                emailError ? styles.inputError : null
              ]}
              placeholder="Email"
              placeholderTextColor={emailError ? '#E74C3C' : '#999'}
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                // Limpa o erro enquanto digita
                if (emailError) setEmailError('');
              }}
              onBlur={handleEmailBlur}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
            />
            <View style={styles.iconContainer}>
              <Text style={styles.icon}>🔒</Text>
            </View>
          </View>

          {/* Campo de Senha */}
          <View style={styles.inputContainer}>
            <TextInput
              style={[
                styles.input,
                senhaError ? styles.inputError : null
              ]}
              placeholder="Senha"
              placeholderTextColor={senhaError ? '#E74C3C' : '#999'}
              value={senha}
              onChangeText={(text) => {
                setSenha(text);
                // Limpa o erro enquanto digita
                if (senhaError) setSenhaError('');
              }}
              onBlur={handleSenhaBlur}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
            />
            <View style={styles.iconContainer}>
              <Text style={styles.icon}>🔒</Text>
            </View>
          </View>

          {/* Mensagem de erro */}
          {(emailError || senhaError) && (
            <Text style={styles.errorText}>
              {emailError || senhaError}
            </Text>
          )}

          {/* Botão Continuar */}
          <TouchableOpacity
            style={[
              styles.button,
              !isFormValid() && styles.buttonDisabled
            ]}
            onPress={handleLogin}
            disabled={!isFormValid() || loading}
            activeOpacity={0.8}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={[
                styles.buttonText,
                !isFormValid() && styles.buttonTextDisabled
              ]}>
                CONTINUAR
              </Text>
            )}
          </TouchableOpacity>

          {/* Link Esqueci minha senha */}
          <TouchableOpacity
            onPress={handleEsqueciSenha}
            disabled={loading}
          >
            <Text style={styles.forgotPassword}>
              Esqueci minha senha {'>'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8A05BE',
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  // Card branco centralizado
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 32,
    width: '100%',
    maxWidth: 450,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 12,
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    textAlign: 'center',
    marginBottom: 32,
  },

  // Container do input com ícone
  inputContainer: {
    position: 'relative',
    marginBottom: 20,
  },

  input: {
    borderBottomWidth: 2,
    borderBottomColor: '#E0E0E0',
    paddingVertical: 12,
    paddingRight: 40, // Espaço pro ícone
    fontSize: 16,
    color: '#333',
  },

  inputError: {
    borderBottomColor: '#E74C3C',
  },

  // Ícone de cadeado
  iconContainer: {
    position: 'absolute',
    right: 8,
    top: 8,
  },

  icon: {
    fontSize: 20,
    opacity: 0.5,
  },

  // Mensagem de erro
  errorText: {
    color: '#E74C3C',
    fontSize: 14,
    textAlign: 'center',
    marginTop: -12,
    marginBottom: 16,
  },

  // Botão principal
  button: {
    backgroundColor: '#8A05BE',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 24,
  },

  buttonDisabled: {
    backgroundColor: '#E0E0E0',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1,
  },

  buttonTextDisabled: {
    color: '#999',
  },

  // Link "Esqueci minha senha"
  forgotPassword: {
    color: '#8A05BE',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});