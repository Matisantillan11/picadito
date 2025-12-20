import { Ionicons } from "@expo/vector-icons";
import { ReactNode, useCallback, useState } from "react";
import {
  StyleSheet,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { Colors } from "~/constants/colors";

export default function SearchBar({
  onOpenAllStadiumsList,
  children,
}: {
  onOpenAllStadiumsList: () => void;
  children: ({
    searchQuery,
    setSearchQuery,
  }: {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
  }) => ReactNode;
}) {
  const colorScheme = useColorScheme();

  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = useCallback(
    (text: string) => {
      setSearchQuery(text);
      /* if (cardVisible) {
        hideCard()
      } */
    },
    [
      /* cardVisible, hideCard */
    ]
  );

  const handleOpenListView = () => {
    onOpenAllStadiumsList();
    setSearchQuery("");
  };

  return (
    <View style={styles.searchContainer}>
      <View
        style={[
          styles.searchBar,
          { borderColor: Colors[colorScheme ?? "light"].borders[200] },
        ]}
      >
        <Ionicons
          name="search"
          size={20}
          color={Colors[colorScheme ?? "light"].borders[400]}
          style={styles.searchIcon}
        />
        <TextInput
          style={[
            styles.searchInput,
            { color: Colors[colorScheme ?? "light"].text[200] },
          ]}
          placeholder="¿A dónde quieres jugar?"
          placeholderTextColor={Colors[colorScheme ?? "light"].borders[400]}
          value={searchQuery}
          onChangeText={handleSearchChange}
        />
        {searchQuery.length > 0 ? (
          <TouchableOpacity onPress={() => handleSearchChange("")}>
            <Ionicons
              name="close-circle"
              size={20}
              color={Colors[colorScheme ?? "light"].borders[400]}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={handleOpenListView}>
            <Ionicons
              name="list"
              size={20}
              color={Colors[colorScheme ?? "light"].borders[400]}
            />
          </TouchableOpacity>
        )}
      </View>

      {children({ searchQuery, setSearchQuery })}
    </View>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    position: "absolute",
    top: 60,
    left: 20,
    right: 20,
    zIndex: 1000,
    elevation: 5,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderWidth: 1,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: "400",
  },
});
