import React from 'react';
import { View, Text, SafeAreaView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Profilestyles } from '../components/style';
import { MMKV } from "react-native-mmkv";

const storage = new MMKV();

const Profile = ({ navigation }) => {
  const data = storage.getString("Logar");

  return (
    <SafeAreaView style={Profilestyles.container}>

      <View style={Profilestyles.card}>
        <Image source={require("../assets/User_Icon.jpg")} style={Profilestyles.avatarPlaceholder} />
        <Text style={Profilestyles.title}>My Profile</Text>

        <View>
          <View style={Profilestyles.infoRow}>
            <Text style={Profilestyles.label}>Name: </Text>
            <Text style={Profilestyles.value}>{JSON.parse(data).Name}</Text>
          </View>
          <View style={Profilestyles.infoRow}>
            <Text style={Profilestyles.label}>Gmail: </Text>
            <Text style={Profilestyles.value}>{JSON.parse(data).Gmail}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={Profilestyles.logoutButton}
          onPress={() => navigation.navigate('LoginRegister')}
        >
          <Ionicons name="log-out-outline" size={20} color="#FFFFFF" />
          <Text style={Profilestyles.logoutButtonText}>Sair</Text>
        </TouchableOpacity>
      </View>

      <View style={Profilestyles.footer}>
        <Text style={Profilestyles.footerText}>
          VoeJá foi fundada em Miami em 2017 e se dedica a conectar pessoas a experiências autênticas e significativas no segmento de viagens de luxo.
          Viaje com expertise, cuidado genuíno e um toque de exclusividade.
        </Text>
        <Text style={Profilestyles.footerContact}>
          +1 (833) 432-0350 | sales@NavLog.us
        </Text>
      </View>

    </SafeAreaView>
  );
};

export default Profile;
