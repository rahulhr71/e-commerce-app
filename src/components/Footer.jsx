import { Ionicons } from "@expo/vector-icons";
import AntDesign from "@expo/vector-icons/AntDesign";
import { TouchableOpacity, View, StyleSheet } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function Footer() {
  const navigation = useNavigation();
  const route = useRoute();

  const isActive = (name) => route.name === name;

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.navigate("Home")}>
        <AntDesign
          name="home"
          size={24}
          color={isActive("Home") ? "#4F46E5" : "black"}
        />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Categories")}>
        <AntDesign
          name="appstore"
          size={24}
          color={isActive("Categories") ? "#4F46E5" : "black"}
        />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Cart")}>
        <Ionicons
          name="bag-outline"
          size={24}
          color={isActive("Cart") ? "#4F46E5" : "black"}
        />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Ionicons
          name="person"
          size={24}
          color={isActive("Login") ? "#4F46E5" : "black"}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
  },
});
