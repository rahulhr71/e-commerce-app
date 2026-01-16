import { View } from "react-native";
import Navbar from "../../components/Navbar";
import ProductGrid from "../../components/ProductsGrid";

export default function HomeScreen() {
  return (
    <View style={{ flex: 1 }}>
      <Navbar />

      <ProductGrid />
    </View>
  );
}
