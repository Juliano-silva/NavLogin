// ScreenDetails.js - Tela que mostra os detalhes do Usuario Escolhido
import React from 'react';
import { View, Text, SafeAreaView,Image } from 'react-native';
import { Detailstyles } from '../components/style';


export default function TelaDetalhes({ route }) {
   const { user } = route.params;

  return (
    <SafeAreaView style={Detailstyles.container}>
      <View style={Detailstyles.card}>
        <Image source={require("../assets/User_Icon.jpg")} style={Detailstyles.avatarPlaceholder}/>
        {/* Separa o Nome do Sobrenome */}
        <Text style={Detailstyles.title}>Informações do Usuário {user.name.split(' ')[0]}</Text>
        <View style={Detailstyles.infoRow}>
          <Text style={Detailstyles.label}>Nome:</Text>
          <Text style={Detailstyles.value}>{user.name}</Text>
        </View>
        <View style={Detailstyles.infoRow}>
          <Text style={Detailstyles.label}>Email:</Text>
          <Text style={Detailstyles.value}>{user.email}</Text>
        </View>

        {/* Verificar se Existe */}
        {user.phone && (
          <View style={Detailstyles.infoRow}>
            <Text style={Detailstyles.label}>Telefone:</Text>
            <Text style={Detailstyles.value}>{user.phone}</Text>
          </View>
        )}
        {user.website && (
          <View style={Detailstyles.infoRow}>
            <Text style={Detailstyles.label}>Website:</Text>
            <Text style={Detailstyles.value}>{user.website}</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}