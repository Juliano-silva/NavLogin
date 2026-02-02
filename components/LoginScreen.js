// LoginScreen.js - Tela de Login e Lista de Usuários
import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, ScrollView } from "react-native";
import { deletarTudo, DefinirUser_Atual, lerListaUsuarios, removerUsuario, SearchUser } from "../components/CrudMMKV";
import { Registrystyles } from "../components/style";
import { MensagemAlert } from "./Alarme";



export function LoginScreen({ navigation }) {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    setUsuarios(lerListaUsuarios());
  }, []);

  const ITEM_HEIGHT = 80; // Altura estimada do seu userBox

  return (
    <ScrollView contentContainerStyle={[Registrystyles.container, { alignItems: "center" }]}>
      <View style={[Registrystyles.card, { width: '90%', alignItems: "center" }]}>
        <Text style={Registrystyles.title}>Usuários Cadastrados</Text>

        {usuarios.length === 0 ? (
          <Text style={{ textAlign: "center", color: "#666" }}>Nenhum usuário registrado.</Text>
        ) : (
          <View style={{ maxHeight: ITEM_HEIGHT * 3, width: '100%' }}>
            <FlatList
              data={usuarios}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <View style={Registrystyles.userBox}>
                  <TouchableOpacity onPress={() => navigation.navigate('Permitir', { id: item.id })}>
                    <View style={Registrystyles.userInfo}>
                      <Text style={Registrystyles.userName}>{item.nome}</Text>
                      <Text style={Registrystyles.userEmail}>{item.email}</Text>
                    </View>
                  </TouchableOpacity>

                  <View style={Registrystyles.buttonContainer}>
                    <TouchableOpacity
                      style={[Registrystyles.button, Registrystyles.editButton]}
                      onPress={() => navigation.navigate("EditarScreen", { id: item.id })}
                    >
                      <Text style={Registrystyles.buttonText}>Editar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[Registrystyles.button, Registrystyles.deleteButton]}
                      onPress={() => {
                        removerUsuario(item.id);
                        navigation.replace('Login');
                      }}
                    >
                      <Text style={Registrystyles.buttonText}>Remover</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            />
          </View>
        )}

        <TouchableOpacity
          style={[Registrystyles.button, { marginTop: 20 }]}
          onPress={() => navigation.navigate("Register")}
        >
          <Text style={Registrystyles.buttonText}>Registrar Novo Usuário</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[Registrystyles.button, { backgroundColor: "red", marginTop: 10 }]}
          onPress={() => {
            deletarTudo();
            setUsuarios([]);
            MensagemAlert("NavLog", "Todos os dados foram apagados!");
          }}
        >
          <Text style={Registrystyles.buttonText}>Apagar Todos</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}


export function AcessarLogin({ route, navigation }) {
  const { id } = route.params || {};
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  useEffect(() => {
    if (id) {
      setNome(SearchUser(id, 'nome'));
      setEmail(SearchUser(id, 'email'));
    }
  }, [id]);

  const handleLogin = () => {
    if (!nome || !senha) {
      MensagemAlert("NavLog", "Por favor, preencha todos os campos!");
      return;
    }

    const usuarios = lerListaUsuarios();
    const usuarioEncontrado = usuarios.find((u) => u.nome === nome && u.senha === senha);

    if (!usuarioEncontrado) {
      MensagemAlert("NavLog", "❌ Usuário não encontrado ou dados incorretos!");
      return;
    }

    MensagemAlert("NavLog", `✅ Bem-Vindo ${nome}!`);

    DefinirUser_Atual(nome, email);
    navigation.navigate('TelaInicial');
  };

  return (
    <View style={Registrystyles.container}>
      <View style={Registrystyles.card}>
        <Text style={Registrystyles.title}>Acessar Conta</Text>

        <TextInput
          style={Registrystyles.input}
          placeholder="Nome"
          placeholderTextColor="#888"
          value={nome}
          onChangeText={setNome}
          autoCapitalize="words"
        />

        <TextInput
          style={Registrystyles.input}
          placeholder="Senha"
          placeholderTextColor="#888"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />

        <TouchableOpacity style={Registrystyles.button} onPress={handleLogin}>
          <Text style={Registrystyles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text style={Registrystyles.linkText}>Voltar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}