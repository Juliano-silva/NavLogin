// HomeScreen.js - Tela Inicial
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, SafeAreaView, Image, ActivityIndicator, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Homestyles } from '../components/style';

export default function TelaInicial({ navigation }) {
  const [data, setData] = useState([]); // Dados da API
  const [filteredData, setFilteredData] = useState([]); // Dados filtrados
  const [searchQuery, setSearchQuery] = useState(''); // Valor do campo de busca
  const [loading, setLoading] = useState(true); // Controle de carregamento

  // Buscar dados da API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((dados) => {
        setData(dados);
        setFilteredData(dados);
      })
      .catch((error) => console.log(`Erro ao buscar dados: ${error}`))
      .finally(() => setLoading(false));
  }, []);

  // Função de busca
  const handleSearch = (text) => {
    setSearchQuery(text);
    if (text) {
      const newData = data.filter((item) => {
        const name = item.name ? item.name.toUpperCase() : '';
        const email = item.email ? item.email.toUpperCase() : '';
        const textData = text.toUpperCase();
        return name.indexOf(textData) > -1 || email.indexOf(textData) > -1;
      });
      setFilteredData(newData);
    } else {
      setFilteredData(data);
    }
  };

  // Renderiza cada usuário
  const renderUserCard = ({ item }) => (
    <TouchableOpacity
      style={Homestyles.userCard}
      onPress={() => navigation.navigate('TelaDetalhes', { user: item })}
    >
      <Image source={require("../assets/User_Icon.jpg")} style={Homestyles.avatarPlaceholder} />
      <View style={Homestyles.userInfo}>
        <Text style={Homestyles.userName}>{item.name}</Text>
        <Text style={Homestyles.userEmail}>{item.email}</Text>
      </View>
    </TouchableOpacity>
  );

  // tela de carregamento
  if (loading) {
    return (
      <View style={[Homestyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#1768beff" />
        <Text>Carregando os usuários...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <SafeAreaView style={Homestyles.container}>
        {/* Header */}
        <View style={Homestyles.header}>
          <View style={Homestyles.searchContainer}>
            <TextInput
              style={Homestyles.searchInput}
              placeholder="Pesquisar nome ou email"
              value={searchQuery}
              onChangeText={handleSearch}
              placeholderTextColor="#888"
            />
            <Ionicons name="search" size={20} color="#888" style={Homestyles.searchIcon} />
          </View>
          <TouchableOpacity
            style={Homestyles.profileIconContainer}
            onPress={() => navigation.navigate('Profile')}
          >
            <Ionicons name="person-circle-outline" size={30} color="#007AFF" />
          </TouchableOpacity>
        </View>

        {/* Lista dos usuários */}
        {filteredData.length > 0 ? (
          <FlatList
            data={filteredData}
            renderItem={renderUserCard}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={Homestyles.userList}
            numColumns={2}
          />
        ) : (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 25, color: '#777' }}>Nenhum usuário encontrado</Text>
          </View>
        )}
      </SafeAreaView>
    </ScrollView>
  );
}

