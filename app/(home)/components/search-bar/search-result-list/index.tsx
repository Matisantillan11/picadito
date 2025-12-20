import { Ionicons } from "@expo/vector-icons";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors } from "~/constants/colors";
import { useColorScheme } from "~/hooks/useColorScheme";
import { Stadium } from "../types";
import EmptyState from "./empty-state";

export default function SearchResultList({
  searchQuery,
  options,
  updateSearchQuery,
  updateSelectedStadium,
}: {
  searchQuery: string;
  updateSearchQuery: (query: string) => void;
  options: Stadium[];
  updateSelectedStadium: (stadium: Stadium) => void;
}) {
  const colorScheme = useColorScheme();
  const shouldShowSearchResults = searchQuery.trim().length > 0;

  const handleStadiumFromSearch = (stadium: Stadium) => {
    updateSelectedStadium(stadium);
    updateSearchQuery("");
  };

  const filteredStadiums = options.filter((stadium) => {
    return stadium.nombre.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <View
      style={[
        styles.searchResults,
        {
          display: shouldShowSearchResults ? "flex" : "none",
          backgroundColor: Colors[colorScheme ?? "light"].background,
        },
      ]}
    >
      <FlatList
        data={filteredStadiums}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.searchResultItem,
              {
                borderBottomColor: Colors[colorScheme ?? "light"].borders[100],
              },
            ]}
            onPress={() => handleStadiumFromSearch(item as Stadium)}
          >
            <View style={styles.searchResultContent}>
              <Text
                style={[
                  styles.searchResultName,
                  { color: Colors[colorScheme ?? "light"].text[200] },
                ]}
              >
                {item.nombre}
              </Text>
              <Text
                style={[
                  styles.searchResultAddress,
                  { color: Colors[colorScheme ?? "light"].borders[400] },
                ]}
              >
                {item.direccion}
              </Text>
              <View style={styles.searchResultMeta}>
                <View style={styles.ratingContainer}>
                  <Ionicons name="star" size={14} color="#FFD700" />
                  <Text
                    style={[
                      styles.rating,
                      {
                        color: Colors[colorScheme ?? "light"].borders[400],
                      },
                    ]}
                  >
                    {item.rating} ({item.reviews})
                  </Text>
                </View>
                <Text
                  style={[
                    styles.price,
                    { color: Colors[colorScheme ?? "light"].primary[600] },
                  ]}
                >
                  ${item.precio.toLocaleString()}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<EmptyState />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchResults: {
    position: "absolute",
    top: 50,
    left: 20,
    right: 20,
    maxHeight: 300,
    borderRadius: 15,
    zIndex: 9999,
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  searchResultItem: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  searchResultContent: {
    flex: 1,
  },
  searchResultName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  searchResultAddress: {
    fontSize: 14,
    marginBottom: 6,
  },
  searchResultMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  rating: {
    fontSize: 12,
  },
  price: {
    fontSize: 14,
    fontWeight: "600",
  },
});
