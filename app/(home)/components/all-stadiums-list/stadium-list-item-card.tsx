import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { Colors } from "~/constants/colors";
import { Stadium } from "../search-bar/types";
import Rating from "../stadium-details/rating";

export default function StadiumListItemCard({
  stadium,
  onPress,
}: {
  stadium: Stadium;
  onPress: () => void;
}) {
  const colorScheme = useColorScheme();

  return (
    <TouchableOpacity
      key={stadium.id}
      style={[
        styles.stadiumListItem,
        {
          borderBottomColor: Colors[colorScheme ?? "light"].borders[100],
        },
      ]}
      onPress={onPress}
    >
      <View style={styles.stadiumListContent}>
        <Text
          style={[
            styles.stadiumListName,
            { color: Colors[colorScheme ?? "light"].text[200] },
          ]}
        >
          {stadium.nombre}
        </Text>
        <Text
          style={[
            styles.stadiumListAddress,
            {
              color: Colors[colorScheme ?? "light"].borders[400],
            },
          ]}
        >
          {stadium.direccion}
        </Text>
        <View style={styles.stadiumListMeta}>
          <Rating reviews={stadium.reviews} rating={stadium.rating} />
          <Text
            style={[
              styles.price,
              {
                color: Colors[colorScheme ?? "light"].primary[600],
              },
            ]}
          >
            ${stadium.precio.toLocaleString()}
          </Text>
          <View
            style={[
              styles.availabilityBadge,
              {
                backgroundColor: stadium.disponible ? "#10B981" : "#EF4444",
              },
            ]}
          >
            <Text style={styles.availabilityText}>
              {stadium.disponible ? "Disponible" : "No disponible"}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  stadiumListItem: {
    paddingVertical: 16,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    marginBottom: 8,
  },
  stadiumListContent: {
    flex: 1,
  },
  stadiumListName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  stadiumListAddress: {
    fontSize: 14,
    marginBottom: 8,
  },
  stadiumListMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  availabilityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  availabilityText: {
    color: "white",
    fontSize: 10,
    fontWeight: "600",
  },
  price: {
    fontSize: 14,
    fontWeight: "600",
  },
});
