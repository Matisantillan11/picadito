import { useCallback, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
import MapView from "react-native-maps";
import { Colors } from "~/constants/colors";
import useLocation from "~/hooks/useLocation";
import AllStadiumsList from "./components/all-stadiums-list";
import Map from "./components/map";
import SearchBar from "./components/search-bar";
import SearchResultList from "./components/search-bar/search-result-list";
import { Stadium } from "./components/search-bar/types";
import StadiumDetails from "./components/stadium-details";
import { canchas } from "./stadiums";

export default function HomeScreen() {
  const [selectedStadium, setSelectedStadium] = useState<Stadium | null>(null);
  const [showAllStadiums, setShowAllStadiums] = useState(false);

  const { location } = useLocation();
  const colorScheme = useColorScheme();

  const screenHeight = Dimensions.get("window").height;
  const slideAnim = useRef(new Animated.Value(screenHeight)).current;

  const mapRef = useRef<MapView>(null);

  const showCard = useCallback(() => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [slideAnim]);

  const hideCard = useCallback(() => {
    Animated.timing(slideAnim, {
      toValue: screenHeight,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [slideAnim, screenHeight]);

  const handleMarkerSelect = (markerId: string) => {
    const stadium = canchas.find((c) => c.id.toString() === markerId);

    if (stadium) {
      setSelectedStadium(stadium as Stadium);
      showCard();
    }
  };

  const handleMarkerDeselect = useCallback(() => {
    hideCard();
    setSelectedStadium(null);
    setShowAllStadiums(false);
  }, [hideCard]);

  const openAllStadiumsList = useCallback(() => {
    setShowAllStadiums(true);
    setSelectedStadium(null);
    showCard();
  }, [showCard]);

  const updateSelectedStadium = useCallback(
    (stadium: Stadium) => {
      setSelectedStadium(stadium);
      setShowAllStadiums(false);

      if (mapRef.current) {
        mapRef.current.animateToRegion(
          {
            latitude: stadium.coordenadas[0],
            longitude: stadium.coordenadas[1],
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          },
          1000
        );
      }

      showCard();
    },
    [setSelectedStadium, setShowAllStadiums, showCard]
  );

  if (!location) {
    return (
      <View>
        <ActivityIndicator
          size="large"
          color={Colors[colorScheme ?? "light"].primary[700]}
        />
      </View>
    );
  }

  return (
    <View style={styles.page}>
      <SearchBar onOpenAllStadiumsList={openAllStadiumsList}>
        {({ searchQuery, setSearchQuery }) => (
          <SearchResultList
            options={canchas as any}
            searchQuery={searchQuery}
            updateSearchQuery={setSearchQuery}
            updateSelectedStadium={updateSelectedStadium}
          />
        )}
      </SearchBar>

      <Map onSelect={handleMarkerSelect} mapRef={mapRef}>
        <AllStadiumsList
          isListVisible={showAllStadiums && !selectedStadium}
          slideAnim={slideAnim}
          selectedStadium={selectedStadium}
          onClose={handleMarkerDeselect}
          updateSelectedStadium={updateSelectedStadium}
        />

        <StadiumDetails
          isVisible={!showAllStadiums && !!selectedStadium}
          onClose={handleMarkerDeselect}
          selectedStadium={selectedStadium}
          slideAnim={slideAnim}
        />
      </Map>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
