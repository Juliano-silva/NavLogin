import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { lerListaUsuarios, salvarListaUsuarios, editarUsuario, SearchUser } from "../components/CrudMMKV";
import { Registrystyles } from "../components/style";
import { MensagemAlert } from "./Alarme";


export function RegisterScreen({ navigation }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [emailMask, setEmailMask] = useState(""); // parte visual do campo

  function handleRegistrar() {
    if (!nome || !email || !senha) {
      MensagemAlert("NavLog", "Por favor, preencha todos os campos!");
      return;
    }

    const usuariosAtuais = lerListaUsuarios();

    const existe = usuariosAtuais.some((u) => u.email === email);
    if (existe) {
      MensagemAlert("NavLog", "E-mail já cadastrado!");
      return;
    }

    const novoUsuario = { id: Date.now().toString(), nome, email, senha };
    const novaLista = [...usuariosAtuais, novoUsuario];
    salvarListaUsuarios(novaLista);

    MensagemAlert("NavLog", "✅ Usuário registrado com sucesso!");

    setNome("");
    setEmailMask("");
    setEmail("");
    setSenha("");

    navigation.navigate("Login");
  }

  // Função responsável pela máscara Gmail
  const handleEmailMask = (text) => {
    const userPart = text.replace("@gmail.com", ""); // impede domínios diferentes
    setEmailMask(userPart); // mostra só o que o usuário digita
    setEmail(`${userPart}@gmail.com`); // salva o email completo no estado real
  };

  return (
    <View style={Registrystyles.container}>
      <View style={Registrystyles.card}>
        <Text style={Registrystyles.title}>Criar Conta</Text>

        <TextInput
          style={Registrystyles.input}
          placeholder="Nome"
          placeholderTextColor="#888"
          value={nome}
          onChangeText={setNome}
        />

        {/* EMAIL FORÇADO GMAIL */}
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TextInput
            style={[Registrystyles.input, { flex: 1 }]}
            placeholder="Email (somente usuário)"
            placeholderTextColor="#888"
            keyboardType="email-address"
            autoCapitalize="none"
            value={emailMask}
            onChangeText={handleEmailMask}
          />
          <Text style={{ marginLeft: -80, color: "#555" }}>@gmail.com</Text>
        </View>

        <TextInput
          style={Registrystyles.input}
          placeholder="Senha"
          placeholderTextColor="#888"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />

        <TouchableOpacity style={Registrystyles.button} onPress={handleRegistrar}>
          <Text style={Registrystyles.buttonText}>Registrar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text style={Registrystyles.linkText}>Já tenho uma conta</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}


export function EditarScreen({ route, navigation }) {
  const { id } = route.params
  const [nome, setNome] = useState(SearchUser(id, "nome"));
  const [email, setEmail] = useState(SearchUser(id, "email"));
  const [senha, setSenha] = useState(SearchUser(id, "senha"));
  const [emailMask, setEmailMask] = useState(email); // parte visual do campo


  function handleEdit() {
    if (!nome || !email || !senha) {
      MensagemAlert("NavLog", "Por favor, preencha todos os campos!");
      return;
    }
    editarUsuario(id, nome, email, senha)
    MensagemAlert("NavLog", "✅ Usuário editado com sucesso!");

    setNome("");
    setEmail("");
    setSenha("");
    navigation.navigate("Login");
  }

  // Função responsável pela máscara Gmail
  const handleEmailMask = (text) => {
    const userPart = text.replace("@gmail.com", ""); // impede domínios diferentes
    setEmailMask(userPart); // mostra só o que o usuário digita
    setEmail(`${userPart}@gmail.com`); // salva o email completo no estado real
  };

  return (
    <View style={Registrystyles.container}>
      <View style={Registrystyles.card}>
        <Text style={Registrystyles.title}>Editar a Conta</Text>

        <TextInput
          style={Registrystyles.input}
          placeholder="Nome"
          placeholderTextColor="#888"
          value={nome}
          onChangeText={setNome}
        />

        {/* EMAIL FORÇADO GMAIL */}
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TextInput
            style={[Registrystyles.input, { flex: 1 }]}
            placeholder="Email (somente usuário)"
            placeholderTextColor="#888"
            keyboardType="email-address"
            autoCapitalize="none"
            value={emailMask}
            onChangeText={handleEmailMask}
          />
          <Text style={{ marginLeft: -80, color: "#555" }}>@gmail.com</Text>
        </View>

        <TextInput
          style={Registrystyles.input}
          placeholder="Senha"
          placeholderTextColor="#888"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />

        <TouchableOpacity style={Registrystyles.button} onPress={handleEdit}>
          <Text style={Registrystyles.buttonText}>Registrar a edição</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text style={Registrystyles.linkText}>Já tenho uma conta</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}