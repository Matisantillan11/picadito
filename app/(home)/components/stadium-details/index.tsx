import { Ionicons } from "@expo/vector-icons";
import {
  Animated,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";

import { Colors } from "~/constants/colors";
import { Stadium } from "../search-bar/types";
import Price from "./price";
import Rating from "./rating";

export default function StadiumDetails({
  isVisible,
  selectedStadium,
  slideAnim,
  onClose,
}: {
  isVisible: boolean;
  selectedStadium: Stadium | null;
  slideAnim: Animated.Value;
  onClose: () => void;
}) {
  const colorScheme = useColorScheme();

  return (
    <Animated.View
      style={[
        styles.card,
        {
          transform: [{ translateY: slideAnim }],
          backgroundColor: Colors[colorScheme ?? "light"].background,
          display: isVisible ? "flex" : "none",
        },
      ]}
    >
      <View style={styles.cardHandle} />

      <ScrollView
        style={styles.cardContent}
        showsVerticalScrollIndicator={false}
      >
        <>
          {/* Stadium Header */}
          <View style={styles.stadiumHeader}>
            <Text
              style={[
                styles.stadiumName,
                { color: Colors[colorScheme ?? "light"].text[200] },
              ]}
            >
              {selectedStadium?.nombre}
            </Text>
            <Rating
              reviews={selectedStadium?.reviews || 0}
              rating={selectedStadium?.rating || 0}
            />
          </View>

          {/* Address */}
          <View style={styles.infoSection}>
            <View style={styles.infoRow}>
              <Ionicons
                name="location"
                size={18}
                color={Colors[colorScheme ?? "light"].primary[500]}
              />
              <Text
                style={[
                  styles.infoText,
                  { color: Colors[colorScheme ?? "light"].text[200] },
                ]}
              >
                {selectedStadium?.direccion}
              </Text>
            </View>
          </View>

          {/* Phone */}
          <View style={styles.infoSection}>
            <View style={styles.infoRow}>
              <Ionicons
                name="call"
                size={18}
                color={Colors[colorScheme ?? "light"].primary[500]}
              />
              <Text
                style={[
                  styles.infoText,
                  { color: Colors[colorScheme ?? "light"].text[200] },
                ]}
              >
                {selectedStadium?.telefono}
              </Text>
            </View>
          </View>

          {/* Price */}
          <Price price={selectedStadium?.precio || 0} />

          {/* Available Hours */}
          <View style={styles.infoSection}>
            <Text
              style={[
                styles.sectionTitle,
                { color: Colors[colorScheme ?? "light"].text[200] },
              ]}
            >
              Horarios Disponibles
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.hoursContainer}
            >
              {selectedStadium?.horarios.map((hour, index) => (
                <View
                  key={index}
                  style={[
                    styles.hourChip,
                    {
                      backgroundColor:
                        Colors[colorScheme ?? "light"].primary[100],
                      borderColor: Colors[colorScheme ?? "light"].primary[300],
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.hourText,
                      {
                        color: Colors[colorScheme ?? "light"].primary[700],
                      },
                    ]}
                  >
                    {hour}
                  </Text>
                </View>
              ))}
            </ScrollView>
          </View>

          {/* Amenities */}
          <View style={styles.infoSection}>
            <Text
              style={[
                styles.sectionTitle,
                { color: Colors[colorScheme ?? "light"].text[200] },
              ]}
            >
              Servicios
            </Text>
            <View style={styles.amenitiesContainer}>
              {selectedStadium?.amenities.map((amenity, index) => (
                <View
                  key={index}
                  style={[
                    styles.amenityChip,
                    {
                      backgroundColor:
                        Colors[colorScheme ?? "light"].borders[50],
                      borderColor: Colors[colorScheme ?? "light"].borders[200],
                    },
                  ]}
                >
                  <Ionicons
                    name="checkmark-circle"
                    size={14}
                    color={Colors[colorScheme ?? "light"].primary[500]}
                  />
                  <Text
                    style={[
                      styles.amenityText,
                      { color: Colors[colorScheme ?? "light"].text[200] },
                    ]}
                  >
                    {amenity}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.infoSection}>
            <View style={styles.infoRow}>
              <Ionicons
                name={
                  selectedStadium?.disponible
                    ? "checkmark-circle"
                    : "close-circle"
                }
                size={18}
                color={selectedStadium?.disponible ? "#10B981" : "#EF4444"}
              />
              <Text
                style={[
                  styles.infoText,
                  {
                    color: selectedStadium?.disponible ? "#10B981" : "#EF4444",
                  },
                ]}
              >
                {selectedStadium?.disponible ? "Disponible" : "No disponible"}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.reserveButton,
              {
                backgroundColor: selectedStadium?.disponible
                  ? Colors[colorScheme ?? "light"].primary[500]
                  : Colors[colorScheme ?? "light"].borders[300],
              },
            ]}
            /* onPress={handleReservation} */
            disabled={!selectedStadium?.disponible}
          >
            <Ionicons name="calendar" size={20} color="white" />
            <Text style={styles.reserveButtonText}>
              {selectedStadium?.disponible ? "Hacer Reserva" : "No Disponible"}
            </Text>
          </TouchableOpacity>
        </>
      </ScrollView>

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

  // Stadium List Styles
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
});
