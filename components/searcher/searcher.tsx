import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { Ionicons } from "@expo/vector-icons";
import { Platform, Text, useWindowDimensions, View } from "react-native";

export default function Searcher(){
    const colorScheme = useColorScheme()
    const {width} = useWindowDimensions()

    return (
        <View
          style={{
            position: 'absolute',
            top: Platform.OS === 'ios' ? 60 : 40,
            alignSelf: 'center',
            width: width - 64,
            height: 60,
            backgroundColor: Colors[colorScheme ?? 'light'].background,
            borderRadius: 100,
            padding: 12,
            
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 10,
            elevation: 8,
            zIndex: 10,
          }}
        >
          <View style={{
            flexDirection: 'row',
          }}>
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              padding: 5,
              borderRadius: 100,
              borderColor:  Colors[colorScheme ?? 'light'].borders[300],
              borderWidth: .5,
              marginRight: 8,
            }}>
              <Ionicons name="search-outline" size={24} color="black" />
            </View>

            <View>
              <Text style={{ fontWeight: 'bold', fontSize: 14 }}>Looking for a place to play soccer?</Text>
              <Text style={{ fontWeight: 'light', fontSize: 12}}>Find your place</Text>
            </View>
          </View>
        </View>
      )
}