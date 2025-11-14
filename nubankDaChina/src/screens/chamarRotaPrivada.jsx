// PrivateTestScreen.js
import React, { useState, useEffect } from 'react';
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
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function PrivateTestScreen() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [privateData, setPrivateData] = useState(null);
  const [error, setError] = useState('');

  // Carrega o token salvo quando a tela abre
  useEffect(() => {
    carregarToken();
  }, []);

  // 🔑 Carrega token do AsyncStorage
  const carregarToken = async () => {
    try {
      const tokenSalvo = await AsyncStorage.getItem('token');
      if (tokenSalvo) {
        setToken(tokenSalvo);
        console.log('Token carregado:', tokenSalvo);
      }
    } catch (error) {
      console.error('Erro ao carregar token:', error);
    }
  };

  // 🔐 Função de LOGIN
  const handleLogin = async () => {
    if (!email || !senha) {
      setError('Preencha email e senha');
      return;
    }

    setLoading(true);
    setError('');

    try {
      console.log('Tentando login com:', { email, senha });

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
      console.log('Resposta do login:', data);

      if (response.ok && data.token) {
        // Salva o token no AsyncStorage
        await AsyncStorage.setItem('token', data.token);
        setToken(data.token);
        
        Alert.alert('✅ Sucesso!', 'Login realizado com sucesso!');
        
        // Limpa os campos
        setEmail('');
        setSenha('');
        
      } else {
        throw new Error(data.message || 'Erro ao fazer login');
      }

    } catch (error) {
      console.error('Erro no login:', error);
      setError(error.message || 'Erro ao conectar com o servidor');
      Alert.alert('❌ Erro no login', error.message);
    } finally {
      setLoading(false);
    }
  };

  // 🚀 Função que chama /PRIVATE (rota protegida)
  const chamarRotaPrivada = async () => {
    if (!token) {
      setError('Você precisa fazer login primeiro!');
      Alert.alert('⚠️ Atenção', 'Faça login primeiro para acessar a rota privada');
      return;
    }

    setLoading(true);
    setError('');
    setPrivateData(null);

    try {
      console.log('Chamando /private com token:', token);

      const response = await fetch('http://localhost:3000/private', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`, // 🔑 Aqui é o pulo do gato!
        },
      });

      const data = await response.json();
      console.log('Resposta do /private:', data);

      if (response.ok) {
        setPrivateData(data);
        Alert.alert('✅ Sucesso!', 'Dados privados recebidos!');
      } else {
        throw new Error(data.message || 'Acesso negado');
      }

    } catch (error) {
      console.error('Erro ao acessar /private:', error);
      setError(error.message || 'Erro ao acessar rota privada');
      Alert.alert('❌ Erro', error.message);
      
      // Se o token expirou ou é inválido, limpa ele
      if (error.message.includes('401') || error.message.includes('token')) {
        await handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  // 🚪 Função de LOGOUT
  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('token');
      setToken(null);
      setPrivateData(null);
      setError('');
      Alert.alert('👋 Logout', 'Você saiu com sucesso!');
    } catch (error) {
      console.error('Erro no logout:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#8A05BE" />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.header}>🔐 Teste de Rota Privada</Text>

          {/* Status do Token */}
          <View style={styles.statusCard}>
            <Text style={styles.statusLabel}>Status:</Text>
            <Text style={[
              styles.statusText,
              token ? styles.statusLogado : styles.statusDeslogado
            ]}>
              {token ? '✅ Logado' : '❌ Não logado'}
            </Text>
            {token && (
              <Text style={styles.tokenPreview}>
                Token: {token.substring(0, 20)}...
              </Text>
            )}
          </View>

          {/* Formulário de Login */}
          {!token && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Login</Text>
              
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                editable={!loading}
              />

              <TextInput
                style={styles.input}
                placeholder="Senha"
                placeholderTextColor="#999"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
                autoCapitalize="none"
                editable={!loading}
              />

              <TouchableOpacity
                style={[styles.button, loading && styles.buttonDisabled]}
                onPress={handleLogin}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.buttonText}>FAZER LOGIN</Text>
                )}
              </TouchableOpacity>
            </View>
          )}

          {/* Botões de Ação */}
          {token && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Ações</Text>
              
              <TouchableOpacity
                style={[styles.button, styles.buttonPrimary]}
                onPress={chamarRotaPrivada}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.buttonText}>🚀 CHAMAR /PRIVATE</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.buttonSecondary]}
                onPress={handleLogout}
                disabled={loading}
              >
                <Text style={styles.buttonText}>🚪 LOGOUT</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Mensagem de Erro */}
          {error && (
            <View style={styles.errorCard}>
              <Text style={styles.errorIcon}>❌</Text>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {/* Dados Recebidos do /private */}
          {privateData && (
            <View style={styles.successCard}>
              <Text style={styles.successIcon}>✅</Text>
              <Text style={styles.successTitle}>Dados Privados Recebidos!</Text>
              <View style={styles.dataContainer}>
                <Text style={styles.dataText}>
                  {JSON.stringify(privateData, null, 2)}
                </Text>
              </View>
            </View>
          )}

          {/* Instruções */}
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>📋 Como usar:</Text>
            <Text style={styles.infoText}>
              1. Faça login com email e senha{'\n'}
              2. Token será salvo automaticamente{'\n'}
              3. Clique em "CHAMAR /PRIVATE"{'\n'}
              4. Veja os dados protegidos aparecerem!
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  scrollContent: {
    flexGrow: 1,
  },

  content: {
    padding: 20,
  },

  header: {
    fontSize: 28,
    fontWeight: '700',
    color: '#8A05BE',
    textAlign: 'center',
    marginBottom: 24,
  },

  // Card de Status
  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  statusLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },

  statusText: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },

  statusLogado: {
    color: '#27AE60',
  },

  statusDeslogado: {
    color: '#E74C3C',
  },

  tokenPreview: {
    fontSize: 12,
    color: '#999',
    fontFamily: 'monospace',
  },

  // Cards gerais
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 16,
  },

  // Inputs
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#333',
    marginBottom: 12,
    backgroundColor: '#FAFAFA',
  },

  // Botões
  button: {
    backgroundColor: '#8A05BE',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },

  buttonPrimary: {
    backgroundColor: '#27AE60',
  },

  buttonSecondary: {
    backgroundColor: '#E74C3C',
    marginTop: 12,
  },

  buttonDisabled: {
    backgroundColor: '#CCC',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

  // Card de Erro
  errorCard: {
    backgroundColor: '#FFF5F5',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#E74C3C',
    flexDirection: 'row',
    alignItems: 'center',
  },

  errorIcon: {
    fontSize: 32,
    marginRight: 12,
  },

  errorText: {
    flex: 1,
    color: '#E74C3C',
    fontSize: 16,
    fontWeight: '600',
  },

  // Card de Sucesso
  successCard: {
    backgroundColor: '#F0FFF4',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#27AE60',
  },

  successIcon: {
    fontSize: 40,
    textAlign: 'center',
    marginBottom: 12,
  },

  successTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#27AE60',
    textAlign: 'center',
    marginBottom: 16,
  },

  dataContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
  },

  dataText: {
    fontFamily: 'monospace',
    fontSize: 14,
    color: '#333',
  },

  // Card de Info
  infoCard: {
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 20,
    borderWidth: 2,
    borderColor: '#2196F3',
  },

  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1976D2',
    marginBottom: 12,
  },

  infoText: {
    fontSize: 14,
    color: '#1565C0',
    lineHeight: 22,
  },
});