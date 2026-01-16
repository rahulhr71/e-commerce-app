import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { selectProductsList } from "../../redux/userSlices/product";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const TrendingBadge = () => (
  <View style={styles.trendingBadge}>
    <Text style={styles.trendingIcon}>🔥</Text>
    <Text style={styles.trendingText}>TRENDING</Text>
  </View>
);

const ProductCard = ({ item, onPress }) => {
  const discountPercent = 20;
  const originalPrice = Math.floor(item.price * 1.25);

  return (
    <TouchableOpacity style={styles.productCard} onPress={onPress}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.image?.[0] }}
          style={styles.productImage}
          resizeMode="cover"
        />
        <TrendingBadge />
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>{discountPercent}% OFF</Text>
        </View>
      </View>

      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={2}>
          {item.name}
        </Text>

        <View style={styles.ratingRow}>
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>4.2 ⭐</Text>
          </View>
          <Text style={styles.reviewCount}>(234)</Text>
        </View>

        <View style={styles.priceRow}>
          <Text style={styles.currentPrice}>₹{item.price}</Text>
          <Text style={styles.originalPrice}>₹{originalPrice}</Text>
          <Text style={styles.discountTag}>{discountPercent}% off</Text>
        </View>

        <View style={styles.deliveryInfo}>
          <Text style={styles.deliveryText}>Free Delivery</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const TrendingProducts = () => {
  const navigation = useNavigation();
  const products = useSelector(selectProductsList);
  const trendingProducts = products?.slice(0, 6) || [];

  const handleProductPress = (product) => {
    navigation.navigate("productDetails", { product });
  };

  const renderProduct = ({ item }) => (
    <ProductCard item={item} onPress={() => handleProductPress(item)} />
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Section */}
      <View style={styles.headerSection}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation?.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}> Trending Now</Text>
          <Text style={styles.headerSubtitle}>
            {trendingProducts.length} Products
          </Text>
        </View>
      </View>

      {/* Info Banner */}
      {/* <View style={styles.infoBanner}>
        <Text style={styles.infoBannerText}>
          Most popular products this week
        </Text>
      </View> */}

      {/* Products List */}
      {trendingProducts.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🔍</Text>
          <Text style={styles.emptyTitle}>No Trending Products</Text>
          <Text style={styles.emptySubtitle}>
            Check back later for popular items!
          </Text>
        </View>
      ) : (
        <FlatList
          data={trendingProducts}
          keyExtractor={(item) => item._id}
          renderItem={renderProduct}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={styles.columnWrapper}
        />
      )}
    </SafeAreaView>
  );
};

export default TrendingProducts;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f3f6",
  },
  headerSection: {
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    alignItems: "center",
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  backIcon: {
    fontSize: 28,
    color: "#212121",
    fontWeight: "bold",
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#212121",
    marginBottom: 2,
  },
  headerSubtitle: {
    fontSize: 13,
    color: "#878787",
  },
  infoBanner: {
    backgroundColor: "#fff3cd",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#ffeaa7",
  },
  infoBannerText: {
    fontSize: 13,
    color: "#856404",
    fontWeight: "500",
    textAlign: "center",
  },
  listContent: {
    padding: 8,
  },
  columnWrapper: {
    justifyContent: "space-between",
  },
  productCard: {
    width: (width - 24) / 2,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 12,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  imageContainer: {
    width: "100%",
    height: 180,
    backgroundColor: "#f8f8f8",
    position: "relative",
  },
  productImage: {
    width: "100%",
    height: "100%",
  },
  trendingBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "#ff6f00",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  trendingIcon: {
    fontSize: 10,
    marginRight: 2,
  },
  trendingText: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "bold",
  },
  discountBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: "#388e3c",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  discountText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "bold",
  },
  productInfo: {
    padding: 12,
  },
  productName: {
    fontSize: 13,
    color: "#212121",
    marginBottom: 8,
    height: 36,
    lineHeight: 18,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  ratingBadge: {
    backgroundColor: "#388e3c",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 6,
  },
  ratingText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
  },
  reviewCount: {
    fontSize: 11,
    color: "#878787",
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    flexWrap: "wrap",
  },
  currentPrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#212121",
    marginRight: 6,
  },
  originalPrice: {
    fontSize: 13,
    color: "#878787",
    textDecorationLine: "line-through",
    marginRight: 6,
  },
  discountTag: {
    fontSize: 12,
    color: "#388e3c",
    fontWeight: "600",
  },
  deliveryInfo: {
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    paddingTop: 8,
  },
  deliveryText: {
    fontSize: 12,
    color: "#388e3c",
    fontWeight: "500",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  emptyIcon: {
    fontSize: 72,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#212121",
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#878787",
    textAlign: "center",
  },
});
