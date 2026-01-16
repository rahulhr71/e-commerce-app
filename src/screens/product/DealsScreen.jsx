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
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { selectProductsList } from "../../redux/userSlices/product";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const DealTimer = () => (
  <View style={styles.dealTimer}>
    <Text style={styles.timerIcon}>⏰</Text>
    <Text style={styles.timerText}>Ends in: 12h 34m</Text>
  </View>
);

const DealBadge = ({ discount }) => (
  <View style={styles.dealBadge}>
    <Text style={styles.dealBadgeText}>{discount}% OFF</Text>
  </View>
);

export const ProductCard = ({ item, onPress }) => {
  const discountPercent = 20; // You can calculate this from item data
  const originalPrice = Math.floor(item.price * 1.25);

  return (
    <TouchableOpacity style={styles.productCard} onPress={onPress}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.image?.[0] }}
          style={styles.productImage}
          resizeMode="cover"
        />
        <DealBadge discount={discountPercent} />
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

const DealsScreen = ({ route }) => {
  const navigation = useNavigation();
  const products = useSelector(selectProductsList);
  const dealsFromParams = route?.params?.deals;

  // Fallback: if no deals passed, derive a deals slice from products
  const deals =
    dealsFromParams && dealsFromParams.length > 0
      ? dealsFromParams
      : products?.slice(6, 12) || [];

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
        <View style={styles.headerContent}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => navigation?.goBack()}
          >
            <Ionicons name="chevron-back" size={24} color="#000" />
          </TouchableOpacity>
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.headerTitle}>Deals of the Day</Text>
            <Text style={styles.headerSubtitle}>
              {deals.length} Deals Available
            </Text>
          </View>
        </View>
        <DealTimer />
      </View>

      {/* Deals List */}
      {deals.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🎁</Text>
          <Text style={styles.emptyTitle}>No Deals Available</Text>
          <Text style={styles.emptySubtitle}>
            Check back later for amazing offers!
          </Text>
        </View>
      ) : (
        <FlatList
          data={deals}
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

export default DealsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f3f6",
  },
  headerSection: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  headerContent: {
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#212121",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#878787",
  },
  dealTimer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff9e6",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  timerIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  timerText: {
    fontSize: 14,
    color: "#ff6f00",
    fontWeight: "600",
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
  dealBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: "#ff6f00",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    alignItems: "center",
  },
  dealBadgeText: {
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
