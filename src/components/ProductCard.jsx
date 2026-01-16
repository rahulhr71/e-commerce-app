import { useNavigation } from "@react-navigation/native";
import { View, Text, Image, StyleSheet, Pressable } from "react-native";
export default function Card({
  ImageUrl = "https://res.csloudinary.com/daynvow7k/image/upload/v1758090809/pwkjx9srt2ropmil9iif.jpg",
  title = "title",
  price = "₹ 2999",
  product,
}) {
  const navigator = useNavigation();
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: ImageUrl }}
        style={{ width: 178, height: 150, objectFit: "contain" }}
      />

      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={{ color: "green", marginVertical: 4 }}>{price}</Text>

        <Pressable
          onPress={() => {
            navigator.navigate("productDetails", { product: product });
          }}
          style={({ pressed }) => ({
            backgroundColor: "#111",
            padding: 10,
            borderRadius: 6,
            opacity: pressed ? 0.6 : 1,
          })}
        >
          <Text style={{ color: "#fff", textAlign: "center" }}>Buy Now</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    elevation: 4, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOpacity: 0.1,
    shadowRadius: 6,
    marginBottom: 25,
  },

  content: {
    padding: 9,
  },
  title: {
    fontSize: 12,
    fontWeight: "bold",
  },
  description: {
    marginTop: 6,
    color: "#555",
  },
});
