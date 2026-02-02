import { Alert } from "react-native";
import { Platform } from 'react-native';


// Função de Alerta
export function MensagemAlert(NameApp, Mensagem) {
    if (Platform.OS === 'android' || Platform.OS === 'ios') {
        Alert.alert(NameApp, Mensagem);
    } else if (Platform.OS === 'web') {
        alert(`${NameApp, Mensagem}`);
    }
}