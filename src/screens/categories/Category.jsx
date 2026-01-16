// import { Text, View } from "react-native";
// import Navbar from "../../components/Navbar";

// export default function Categories() {
//   return (
//     <View style={{ flex: 1 }}>
//       <Navbar />
//       <Text>profile Categories</Text>
//     </View>
//   );
// }

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  TextInput,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import {
  getProductsList,
  selectProductsList,
  selectProductsLoading,
} from "../../redux/userSlices/product";
const { width } = Dimensions.get("window");
const ITEM_WIDTH = (width - 48) / 2;

// Sample products data
const PRODUCTS_DATA = [
  {
    _id: "67ffad204b8d75f375ed9b48",
    name: "T-SHIRT",
    description: "HEAVY QUALITY SHIRT FOR MEN",
    price: 899,
    image: [
      "https://res.cloudinary.com/daynvow7k/image/upload/v1744809245/dlukkh9xpoil8mo55ubm.png",
      "https://res.cloudinary.com/daynvow7k/image/upload/v1744809246/c1qragqhxborjjf38qxs.png",
      "https://res.cloudinary.com/daynvow7k/image/upload/v1744809246/vuc7ofsj4v8lvspaqio5.png",
      "https://res.cloudinary.com/daynvow7k/image/upload/v1744809248/akmpcw3hlg6yzevmaoyo.png",
    ],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["XL", "L", "M", "XXL"],
    bestseller: false,
    date: 1744809248074,
  },
  {
    _id: "6801e8761175733990808821",
    name: "T-shirt",
    description: "best quality T-shirt ",
    price: 199,
    image: [
      "https://res.cloudinary.com/daynvow7k/image/upload/v1744955509/ijfvb7kruqlzhgjlghos.png",
      "https://res.cloudinary.com/daynvow7k/image/upload/v1744955510/ni6blyjqw8rmqizb2eez.png",
      "https://res.cloudinary.com/daynvow7k/image/upload/v1744955510/snahfwv5kxduswyfogac.png",
      "https://res.cloudinary.com/daynvow7k/image/upload/v1744955509/mymaf3sennguvblmkhil.png",
    ],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["M", "XL", "L", "XXL"],
    bestseller: false,
    date: 1744955510913,
  },
  {
    _id: "6846d35bd7076a150b5c8d9f",
    name: "kids dress",
    description:
      "Let your little princess shine in this elegant pink tulle party dress.",
    price: 1299,
    image: [
      "https://res.cloudinary.com/daynvow7k/image/upload/v1749472095/y8g13qiai5w4bpkn6xqd.png",
      "https://res.cloudinary.com/daynvow7k/image/upload/v1749472095/ipibaelobxvdsqczwk0e.png",
      "https://res.cloudinary.com/daynvow7k/image/upload/v1749472095/ccaepr8yxwg6ezwcy5x1.png",
      "https://res.cloudinary.com/daynvow7k/image/upload/v1749472095/yhstehpbgti7zvn5c5oh.png",
    ],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M"],
    bestseller: false,
    date: 1749472091104,
  },
  {
    _id: "6846d42cd7076a150b5c8da4",
    name: "t-shirt",
    description: "heavy quality t-shirt for women",
    price: 700,
    image: [
      "https://res.cloudinary.com/daynvow7k/image/upload/v1749472283/mmq57bzhkrpg0ty28zqs.png",
      "https://res.cloudinary.com/daynvow7k/image/upload/v1749472303/s9rm6oijuu2etp8soyc0.png",
      "https://res.cloudinary.com/daynvow7k/image/upload/v1749472303/cu4ybt5dbg9c1ljmt5ay.png",
      "https://res.cloudinary.com/daynvow7k/image/upload/v1749472299/osvzxeaitjmywp6nttht.png",
    ],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL", "XXL"],
    bestseller: false,
    date: 1749472300893,
  },
];

const Categories = ({ route, navigation }) => {
  const category = route?.params?.category || "All";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [selectedSort, setSelectedSort] = useState("Latest");
  const [favorites, setFavorites] = useState([]);

  const dispatch = useDispatch();
  const products = useSelector(selectProductsList);
  const loading = useSelector(selectProductsLoading);

  useEffect(() => {
    dispatch(getProductsList());
  }, [dispatch]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }
  // Filter products by category and search
  const getFilteredProducts = () => {
    let filtered = PRODUCTS_DATA;

    // Filter by category
    if (category !== "All") {
      filtered = filtered.filter((p) => p.category === category);
    }

    // Filter by subcategory
    if (selectedFilter !== "All") {
      filtered = filtered.filter((p) => p.subCategory === selectedFilter);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort products
    switch (selectedSort) {
      case "Price: Low to High":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "Price: High to Low":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "Latest":
        filtered.sort((a, b) => b.date - a.date);
        break;
      default:
        break;
    }

    return filtered;
  };

  const toggleFavorite = (productId) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const renderProductCard = ({ item }) => {
    const isFavorite = favorites.includes(item._id);

    return (
      <TouchableOpacity
        style={styles.productCard}
        onPress={() =>
          navigation?.navigate("productDetails", { product: item })
        }
        activeOpacity={0.9}
      >
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: item.image[0] }}
            style={styles.productImage}
            resizeMode="cover"
          />
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => toggleFavorite(item._id)}
          >
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={20}
              color={isFavorite ? "#ff0000" : "#666"}
            />
          </TouchableOpacity>
          {item.bestseller && (
            <View style={styles.bestsellerBadge}>
              <Ionicons name="star" size={10} color="#fff" />
              <Text style={styles.bestsellerText}>Bestseller</Text>
            </View>
          )}
        </View>

        <View style={styles.productInfo}>
          <Text style={styles.productName} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.productDesc} numberOfLines={2}>
            {item.description}
          </Text>

          <View style={styles.priceContainer}>
            <Text style={styles.price}>₹{item.price}</Text>
            <Text style={styles.originalPrice}>
              ₹{Math.round(item.price * 1.5)}
            </Text>
          </View>

          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{item.category}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const filters = ["All", "Topwear", "Bottomwear", "Winterwear"];
  const sortOptions = ["Latest", "Price: Low to High", "Price: High to Low"];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation?.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{category}</Text>
        <TouchableOpacity style={styles.cartButton}>
          <Ionicons name="cart-outline" size={24} color="#000" />
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>2</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#666" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery("")}>
            <Ionicons name="close-circle" size={20} color="#666" />
          </TouchableOpacity>
        )}
      </View>

      {/* Filter Chips */}
      <View style={styles.filterContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={filters}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.filterChip,
                selectedFilter === item && styles.filterChipActive,
              ]}
              onPress={() => setSelectedFilter(item)}
            >
              <Text
                style={[
                  styles.filterText,
                  selectedFilter === item && styles.filterTextActive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Sort and Results */}
      <View style={styles.resultsBar}>
        <Text style={styles.resultsText}>
          {getFilteredProducts().length} Products
        </Text>
        <TouchableOpacity style={styles.sortButton}>
          <Ionicons name="swap-vertical-outline" size={16} color="#666" />
          <Text style={styles.sortText}>{selectedSort}</Text>
        </TouchableOpacity>
      </View>

      {/* Products Grid */}
      <FlatList
        data={getFilteredProducts()}
        renderItem={renderProductCard}
        keyExtractor={(item) => item._id}
        numColumns={2}
        contentContainerStyle={styles.productList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={60} color="#ccc" />
            <Text style={styles.emptyText}>No products found</Text>
            <Text style={styles.emptySubtext}>Try adjusting your filters</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#000",
    flex: 1,
    textAlign: "center",
  },
  cartButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  cartBadge: {
    position: "absolute",
    top: -2,
    right: -2,
    backgroundColor: "#ff0000",
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    marginHorizontal: 16,
    marginTop: 16,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#000",
  },
  filterContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#f5f5f5",
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: "#000",
  },
  filterText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
  filterTextActive: {
    color: "#fff",
  },
  resultsBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  resultsText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000",
  },
  sortButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  sortText: {
    fontSize: 14,
    color: "#666",
  },
  productList: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  productCard: {
    width: ITEM_WIDTH,
    marginBottom: 16,
    marginRight: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#f0f0f0",
  },
  imageContainer: {
    width: "100%",
    height: ITEM_WIDTH * 1.2,
    backgroundColor: "#f8f8f8",
    position: "relative",
  },
  productImage: {
    width: "100%",
    height: "100%",
  },
  favoriteButton: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  bestsellerBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: "#ff6b6b",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  bestsellerText: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "600",
  },
  productInfo: {
    padding: 12,
  },
  productName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000",
    marginBottom: 4,
  },
  productDesc: {
    fontSize: 12,
    color: "#666",
    marginBottom: 8,
    lineHeight: 16,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000",
  },
  originalPrice: {
    fontSize: 13,
    color: "#999",
    textDecorationLine: "line-through",
  },
  categoryBadge: {
    backgroundColor: "#f0f0f0",
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryText: {
    fontSize: 11,
    color: "#666",
    fontWeight: "600",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#666",
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#999",
    marginTop: 4,
  },
});

export default Categories;
