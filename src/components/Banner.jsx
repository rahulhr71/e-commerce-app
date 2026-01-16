import { useFonts } from "expo-font";
import { Image, Text, View } from "react-native";

export default function Banner() {
  const [fontsLoaded] = useFonts({
    Prata: require("../assets/fonts/Prata-Regular.ttf"),
  });
  if (!fontsLoaded) return null;
  return (
    <View
      style={{
        borderWidth: 1,
        marginBottom: 10,
        flexDirection: "row",
        alignItems: "center",

        borderColor: "gray",
        justifyContent: "space-between",
      }}
    >
      <View style={{ paddingLeft: 10 }}>
        <Text style={{ fontSize: 10 }}>Our Best Seller -----</Text>
        <Text style={{ fontSize: 20, fontFamily: "Prata" }}>
          Latest Arrivals
        </Text>
        <Text style={{ fontSize: 10, textAlign: "right" }}>----- Shop Now</Text>
      </View>
      <Image
        source={require("../assets/images/i.png")}
        style={{ width: 200, height: 200, objectFit: "fill" }}
      />
    </View>
  );
}
