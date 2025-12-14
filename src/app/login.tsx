import { Text, TextInput, View } from "react-native";
import { Button } from "../componentes/button";

export default function Login() {
  return (
    <View style={{ flex: 1, padding: 32, justifyContent: "center" }}>
      <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 32, textAlign: "center" }}>
        Login
      </Text>

      <TextInput
        placeholder="Cpf"
        style={{
          height: 52,
          borderWidth: 1,
          borderRadius: 10,
          paddingHorizontal: 16,
          marginBottom: 16,
        }}
      />

      <TextInput
        placeholder="Senha"
        secureTextEntry
        style={{
          height: 52,
          borderWidth: 1,
          borderRadius: 10,
          paddingHorizontal: 16,
          marginBottom: 24,
        }}
      />

      <Button onPress={() => {}} width="100%" />
    </View>
  );
}
