import { useRouter } from "expo-router";
import { ImageBackground, StyleSheet, View } from "react-native";
import { Button } from "../componentes/button";

export default function TelaInicial() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("../assets/images/tela_inicial.png")}
      style={styles.image}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <View style={styles.footer}>
          <Button
            onPress={() => router.push("/login")}
            width="70%"
          />
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  image: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "center",
  },
  footer: {
    position: "absolute",
    bottom: 140, // distância do fundo
    width: "100%",
    marginBottom: 100,
    alignItems: "center",
  },
});

//<Button onPress={() => console.log("Ir para login")} /> no terminal aparece o log
//<Button onPress={() => {}} width="90%" />
//<Button onPress={() => alert("Cliquei no botão")} /> se eu quiser testar o botão