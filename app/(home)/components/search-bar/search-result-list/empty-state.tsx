import { StyleSheet, Text, View } from "react-native";
import { Colors } from "~/constants/colors";
import { useColorScheme } from "~/hooks/useColorScheme";

export default function EmptyState() {
  const colorScheme = useColorScheme();

  return (
    <View style={styles.emptySearch}>
      <Text
        style={[
          styles.emptyText,
          { color: Colors[colorScheme ?? "light"].borders[400] },
        ]}
      >
        No se encontraron canchas
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  emptySearch: {
    padding: 20,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    fontStyle: "italic",
  },
});
