import { Alert, StyleSheet, Text, View } from "react-native"

import { Button } from "../componentes/button"

export default function Index() {
    function handleMessage(){
        const name = "Natan"
        Alert.alert(`Olá, ${name}!`)
    }

    return(
        <View style={styles.container}>
          <Text style={styles.title}> Olá Elinatan, não desista!!!</Text>  

        <Button onPress={handleMessage} />
        </View>
    )      
}

 const styles = StyleSheet.create({
        container:{
            flex: 1,
            //backgroundColor: "blue", mudar tela de fundo
            padding: 32,
            justifyContent: "center",   
            gap: 16,   
        },
        title: {
            color: "blue", //pode ser hexadecimal
            fontSize: 26,
            fontWeight: "bold",         
        },
    })