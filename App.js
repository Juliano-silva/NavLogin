// App.js
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import TelaInicial from "./routes/HomeScreen";
import TelaDetalhes from "./routes/ScreenDetails";
import Registry from "./routes/Registry";
import Profile from "./routes/Profile";

const Stack = createStackNavigator();


export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="LoginRegister">
        {/* Link para a Tela Inicial */}
        <Stack.Screen
          name="TelaInicial"
          component={TelaInicial}
          options={{ headerShown: false }}
        />

        {/* Link para a Tela de Detalhes */}
        <Stack.Screen
          name="TelaDetalhes"
          component={TelaDetalhes}
          options={{ title: "Detalhes do Usuário" }}
        />

        {/* Link para a Tela do Seu Perfil Logado */}
        <Stack.Screen
          name="Profile"
          component={Profile}
          options={{ title: "Profile" }}
        />

        {/* Link para a Tela de Login e Registro */}
        <Stack.Screen
          name="LoginRegister"
          component={Registry}
          options={{
            title: "Login e Register",
            headerShown: false
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  )
}


