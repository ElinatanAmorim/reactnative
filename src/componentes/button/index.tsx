import { Text, TouchableOpacity } from "react-native";
import { styles } from "./styles";

type ButtonProps = {
  onPress: () => void;
  width?: number | string; // 👈 novo
};

export function Button({ onPress, width = "100%" }: ButtonProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[styles.button, { width }]} // 👈 largura dinâmica
      onPress={onPress}
    >
      <Text style={styles.title}>Acesse o App</Text>
    </TouchableOpacity>
  );
}