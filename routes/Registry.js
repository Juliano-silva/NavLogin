import React, { useState, useEffect } from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { LoginScreen,AcessarLogin } from "../components/LoginScreen";
import { RegisterScreen, EditarScreen } from "../components/RegisterScreen";

const Stack = createStackNavigator();

export default function LoginRegister() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="EditarScreen" component={EditarScreen} />
      <Stack.Screen name="Permitir" component={AcessarLogin} />
    </Stack.Navigator>
  );
}