import { Ionicons } from "@expo/vector-icons";
import {
  Animated,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors } from "~/constants/colors";
import { useColorScheme } from "~/hooks/useColorScheme";
import { stadiums } from "../../stadiums";
import { Stadium } from "../search-bar/types";
import StadiumListItemCard from "./stadium-list-item-card";

export default function AllStadiumsList({
  isListVisible,
  slideAnim,
  selectedStadium,
  onClose,
  updateSelectedStadium,
}: {
  isListVisible: boolean;
  slideAnim: Animated.Value;
  selectedStadium: Stadium | null;
  onClose: () => void;
  updateSelectedStadium: (stadium: Stadium) => void;
}) {
  const colorScheme = useColorScheme();

  return (
    <Animated.View
      style={[
        styles.card,
        {
          transform: [{ translateY: slideAnim }],
          backgroundColor: Colors[colorScheme ?? "light"].background,
          display: isListVisible && !selectedStadium ? "flex" : "none",
        },
      ]}
    >
      <View style={styles.cardHandle} />

      <ScrollView
        style={styles.cardContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.stadiumHeader}>
          <Text
            style={[
              styles.stadiumName,
              { color: Colors[colorScheme ?? "light"].text[200] },
            ]}
          >
            Todas las Canchas
          </Text>
          <Text
            style={{
              color: Colors[colorScheme ?? "light"].borders[400],
              fontSize: 12,
            }}
          >
            {stadiums.length} canchas disponibles
          </Text>
        </View>

        {stadiums.map((stadium) => (
          <StadiumListItemCard
            key={stadium.id}
            stadium={stadium}
            onPress={() => updateSelectedStadium(stadium as Stadium)}
          />
        ))}
      </ScrollView>

      {/* Close Button */}
      <TouchableOpacity
        style={[
          styles.closeButton,
          { backgroundColor: Colors[colorScheme ?? "light"].borders[100] },
        ]}
        onPress={onClose}
      >
        <Ionicons
          name="close"
          size={20}
          color={Colors[colorScheme ?? "light"].borders[400]}
        />
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "white",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    maxHeight: Dimensions.get("window").height * 0.7,
  },
  cardHandle: {
    width: 40,
    height: 4,
    backgroundColor: "#E0E0E0",
    borderRadius: 2,
    alignSelf: "center",
    marginTop: 12,
    marginBottom: 8,
  },
  cardContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  closeButton: {
    position: "absolute",
    top: 15,
    right: 15,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  // Stadium Info Styles
  stadiumHeader: {
    marginBottom: 20,
  },
  stadiumName: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 8,
  },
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },

  // Hours Styles
  hoursContainer: {
    marginTop: 8,
  },
  hourChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
    borderWidth: 1,
  },
  hourText: {
    fontSize: 14,
    fontWeight: "500",
  },

  // Amenities Styles
  amenitiesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  amenityChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    gap: 4,
  },
  amenityText: {
    fontSize: 12,
    fontWeight: "500",
  },

  // Reserve Button Styles
  reserveButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 20,
    gap: 8,
  },
  reserveButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
