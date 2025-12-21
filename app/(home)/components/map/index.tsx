import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { Colors } from "~/constants/colors";
import { useColorScheme } from "~/hooks/useColorScheme";
import { stadiums } from "../../stadiums";

export default function Map({
  onSelect,
  children,
  mapRef,
}: {
  onSelect: (stadiumId: string) => void;
  children: React.ReactNode;
  mapRef: React.RefObject<MapView | null>;
}) {
  const colorScheme = useColorScheme();

  return (
    <View style={{ flex: 1 }}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={{
          latitude: -31.4201, // Córdoba Capital coordinates
          longitude: -64.1888,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
        zoomControlEnabled
        zoomEnabled
        zoomTapEnabled
        userLocationPriority="high"
        showsMyLocationButton
      >
        {stadiums.map((stadium) => (
          <Marker
            key={stadium.id}
            identifier={stadium.id.toString()}
            coordinate={{
              latitude: stadium.coordinates[0],
              longitude: stadium.coordinates[1],
            }}
            onSelect={() => onSelect(stadium.id.toString())}
            anchor={{ x: 0.5, y: 1 }}
          >
            <View style={styles.markerContainer}>
              <View
                style={[
                  styles.markerPin,
                  {
                    backgroundColor: stadium.available
                      ? Colors[colorScheme ?? "light"].primary[500]
                      : Colors[colorScheme ?? "light"].borders[400],
                  },
                ]}
              >
                <View style={styles.iconContainer}>
                  <Ionicons name="football" size={18} color="white" />
                </View>
              </View>
            </View>
          </Marker>
        ))}
      </MapView>

      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    ...StyleSheet.absoluteFillObject,
  },

  markerContainer: {
    width: 40,
    height: 48,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 4,
  },

  markerPin: {
    width: 28,
    height: 30,
    borderRadius: 16,
    borderBottomRightRadius: 0,
    transform: [{ rotate: "45deg" }],
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },

  iconContainer: {
    transform: [{ rotate: "-45deg" }],
  },
});
