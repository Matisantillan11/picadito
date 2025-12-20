import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, useColorScheme, View } from "react-native";
import { Colors } from "~/constants/colors";

export default function Price({ price }: { price: number }) {
  const colorScheme = useColorScheme();

  return (
    <View style={styles.infoSection}>
      <View style={styles.infoRow}>
        <Ionicons
          name="cash"
          size={18}
          color={Colors[colorScheme ?? "light"].primary[500]}
        />
        <Text
          style={[
            styles.priceText,
            { color: Colors[colorScheme ?? "light"].primary[600] },
          ]}
        >
          ${price.toLocaleString()} por hora
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  infoSection: {
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  infoText: {
    fontSize: 16,
    flex: 1,
  },
  priceText: {
    fontSize: 18,
    fontWeight: "600",
  },
});
