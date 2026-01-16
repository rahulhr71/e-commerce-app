import { Image, Text, TouchableOpacity, View } from "react-native";
import Searchbar from "./core/SearchBar";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
export default function Navbar() {
  const navigator = useNavigation();
  return (
    <SafeAreaView
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",

        height: 90,
      }}
    >
      <Image
        source={require("../assets/logo.png")}
        style={{ width: 100, height: 50 }}
      />
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            marginRight: 6,
          }}
        >
          <Searchbar onSearch={() => {}} />
          <TouchableOpacity onPress={() => navigator.navigate("Notifications")}>
            <Ionicons
              name="notifications-outline"
              style={{ height: 24 }}
              size={24}
              color="black"
            />
            <View
              style={{
                height: 10,
                width: 10,
                backgroundColor: "red",
                position: "absolute",
                right: 0,
                borderRadius: "100%",
              }}
            />
          </TouchableOpacity>
        </View>

        {/* <Ionicons
          name="person"
          size={26}
          color="black"
          style={{ marginRight: 10 }}
        />
        <Ionicons
          name="bag-outline"
          size={26}
          color="black"
          style={{ marginRight: 10 }}
        />
        <Ionicons
          name="menu"
          size={28}
          color="black"
          style={{ marginRight: 7 }}
        /> */}
      </View>
    </SafeAreaView>
  );
}
