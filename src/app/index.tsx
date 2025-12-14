import { ImageBackground, StyleSheet, View } from 'react-native';
import { Button } from "../componentes/button";

export default function TelaInicial() {
  return (
    <ImageBackground
      source={require('../assets/images/tela_inicial.png')}
      style={styles.image}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <View style={styles.footer}>
          <Button onPress={() => {}} width="90%" />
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
    padding: 32,
    justifyContent: "flex-end",
  },
  footer: {
    width: "100%",
    marginBottom: 210,
    alignItems: "center",
  },
});
