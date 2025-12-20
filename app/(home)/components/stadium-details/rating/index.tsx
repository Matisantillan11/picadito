import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, useColorScheme, View } from "react-native";
import { Colors } from "~/constants/colors";

export default function Rating({
  reviews,
  rating,
}: {
  reviews: number;
  rating: number;
}) {
  const colorScheme = useColorScheme();
  return (
    <View style={styles.ratingContainer}>
      <Ionicons name="star" size={16} color="#FFD700" />
      <Text
        style={[
          styles.rating,
          { color: Colors[colorScheme ?? "light"].borders[400] },
        ]}
      >
        {rating} ({reviews} reseñas)
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  rating: {
    fontSize: 12,
  },
});
