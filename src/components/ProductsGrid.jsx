import {
  FlatList,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Dimensions,
  StyleSheet,
} from "react-native";
import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getProductsList,
  selectProductsList,
  selectProductsLoading,
} from "../redux/userSlices/product";
import Banner from "./Banner";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

// Category icons
const categories = [
  { id: 1, name: "Electronics", icon: "📱" },
  { id: 2, name: "Fashion", icon: "👕" },
  { id: 3, name: "Home", icon: "🏠" },
  { id: 4, name: "Beauty", icon: "💄" },
  { id: 5, name: "Books", icon: "📚" },
  { id: 6, name: "Toys", icon: "🎮" },
  { id: 7, name: "Sports", icon: "⚽" },
  { id: 8, name: "Groceries", icon: "🛒" },
];

const getCategoryName = (id) => {
  const category = categories.find((cat) => cat.id === id);
  return category ? category.name : "Unknown";
};

const CategoryItem = ({ item, onPress, isSelected }) => (
  <TouchableOpacity style={styles.categoryItem} onPress={onPress}>
    <View
      style={[styles.categoryIcon, isSelected && styles.categoryIconSelected]}
    >
      <Text style={styles.categoryEmoji}>{item.icon}</Text>
    </View>
    <Text
      style={[styles.categoryText, isSelected && styles.categoryTextSelected]}
    >
      {item.name}
    </Text>
  </TouchableOpacity>
);

const DealTimer = () => (
  <View style={styles.dealTimer}>
    <Text style={styles.timerText}>⏰ Ends in: 12h 34m</Text>
  </View>
);

const SectionHeader = ({ title, actionText, onActionPress }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {actionText && (
      <TouchableOpacity onPress={onActionPress}>
        <Text style={styles.sectionAction}>{actionText}</Text>
      </TouchableOpacity>
    )}
  </View>
);

const ProductCard = ({ item, onPress }) => (
  <TouchableOpacity style={styles.productCard} onPress={onPress}>
    <View style={styles.productImageContainer}>
      <Image
        source={{ uri: item.image?.[0] }}
        style={styles.productImage}
        resizeMode="cover"
      />
      <View style={styles.discountBadge}>
        <Text style={styles.discountText}>20% OFF</Text>
      </View>
    </View>
    <View style={styles.productInfo}>
      <Text style={styles.productName} numberOfLines={2}>
        {item.name}
      </Text>
      <View style={styles.priceContainer}>
        <Text style={styles.productPrice}>₹{item.price}</Text>
        <Text style={styles.originalPrice}>
          ₹{Math.floor(item.price * 1.25)}
        </Text>
      </View>
      <View style={styles.ratingContainer}>
        <Text style={styles.rating}>⭐ 4.2</Text>
        <Text style={styles.reviews}>(234)</Text>
      </View>
    </View>
  </TouchableOpacity>
);

const OfferCard = ({ color, title, subtitle, onPress }) => (
  <TouchableOpacity
    style={[styles.offerCard, { backgroundColor: color }]}
    onPress={onPress}
  >
    <Text style={styles.offerTitle}>{title}</Text>
    <Text style={styles.offerSubtitle}>{subtitle}</Text>
  </TouchableOpacity>
);

const ProductsGrid = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const products = useSelector(selectProductsList);
  const loading = useSelector(selectProductsLoading);
  const scrollViewRef = useRef(null);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [displayProducts, setDisplayProducts] = useState([]);

  useEffect(() => {
    dispatch(getProductsList());
  }, [dispatch]);

  useEffect(() => {
    // Update display products when products change
    if (products) {
      if (selectedCategory) {
        const filtered = products.filter(
          (p) => p.categoryId === selectedCategory
        );
        setDisplayProducts(filtered);
      } else {
        setDisplayProducts(products);
      }
    }
  }, [products, selectedCategory]);

  const handleCategoryPress = (categoryId) => {
    if (selectedCategory === categoryId) {
      // If clicking the same category, clear filter
      setSelectedCategory(null);
      setDisplayProducts(products);
    } else {
      setSelectedCategory(categoryId);
      // Filter products by category
      const filtered = products.filter((p) => p.categoryId === categoryId);
      setDisplayProducts(filtered);
    }

    // Optionally scroll to top
    scrollViewRef.current?.scrollTo({ y: 0, animated: true });
  };

  const handleClearCategory = () => {
    setSelectedCategory(null);
    setDisplayProducts(products);
  };

  const productsToShow = selectedCategory ? displayProducts : products;

  const handleProductPress = (product) => {
    navigation.navigate("productDetails", { product });
  };

  const handleViewAllDeals = () => {
    // Navigate to the Deals screen and pass the current dealProducts
    navigation.navigate("Deals", { deals: dealProducts });
  };

  const handleViewAllTrending = () => {
    navigation.navigate("TrendingProducts");
  };

  const handleOfferPress = (offerType) => {
    // You can implement this later or remove if not needed
    console.log("Offer pressed:", offerType);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2874f0" />
      </View>
    );
  }

  const featuredProducts = productsToShow?.slice(0, 6) || [];
  const dealProducts = productsToShow?.slice(6, 12) || [];
  const moreProducts = productsToShow?.slice(12) || [];

  return (
    <ScrollView
      ref={scrollViewRef}
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Category Filter Banner */}
      {selectedCategory && (
        <View style={styles.categoryBanner}>
          <Text style={styles.categoryBannerText}>
            Showing: {getCategoryName(selectedCategory)}
          </Text>
          <TouchableOpacity
            onPress={handleClearCategory}
            style={styles.clearFilterButton}
          >
            <Text style={styles.clearFilterText}>Clear Filter ✕</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Banner */}
      <Banner />

      {/* Categories */}
      <View style={styles.section}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {categories.map((item) => (
            <CategoryItem
              key={item.id}
              item={item}
              isSelected={selectedCategory === item.id}
              onPress={() => handleCategoryPress(item.id)}
            />
          ))}
        </ScrollView>
      </View>

      {/* Offers Section */}
      <View style={styles.section}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.offersContainer}
        >
          <OfferCard
            color="#FFE5B4"
            title="Mega Sale"
            subtitle="Up to 70% OFF"
            onPress={() => handleOfferPress("mega-sale")}
          />
          <OfferCard
            color="#E8F5E9"
            title="Bank Offer"
            subtitle="Extra 10% OFF"
            onPress={() => handleOfferPress("bank-offer")}
          />
          <OfferCard
            color="#FFF3E0"
            title="Free Delivery"
            subtitle="On orders above ₹499"
            onPress={() => handleOfferPress("free-delivery")}
          />
        </ScrollView>
      </View>

      {/* No Products Message */}
      {productsToShow && productsToShow.length === 0 && (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📦</Text>
          <Text style={styles.emptyText}>
            No products found in this category
          </Text>
          <TouchableOpacity
            style={styles.clearFilterButtonLarge}
            onPress={handleClearCategory}
          >
            <Text style={styles.clearFilterButtonText}>View All Products</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Deals of the Day */}
      {dealProducts.length > 0 && (
        <View style={styles.section}>
          <SectionHeader
            title="⚡ Deals of the Day"
            actionText="View All →"
            onActionPress={handleViewAllDeals}
          />
          <DealTimer />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productsRow}
          >
            {dealProducts.map((item) => (
              <ProductCard
                key={item._id}
                item={item}
                onPress={() => handleProductPress(item)}
              />
            ))}
          </ScrollView>
        </View>
      )}

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <View style={styles.section}>
          <SectionHeader
            title="🔥 Trending Now"
            actionText="See All →"
            onActionPress={handleViewAllTrending}
          />
          <View style={styles.productsGrid}>
            {featuredProducts.map((item) => (
              <ProductCard
                key={item._id}
                item={item}
                onPress={() => handleProductPress(item)}
              />
            ))}
          </View>
        </View>
      )}

      {/* Brand Banner */}
      <TouchableOpacity
        style={styles.brandBanner}
        onPress={() => console.log("Brands")}
      >
        <Text style={styles.brandBannerText}>Top Brands</Text>
        <Text style={styles.brandBannerSubtext}>Minimum 50% Off</Text>
      </TouchableOpacity>

      {/* More Products */}
      {moreProducts.length > 0 && (
        <View style={styles.section}>
          <SectionHeader title="📦 More Products" />
          <View style={styles.productsGrid}>
            {moreProducts.map((item) => (
              <ProductCard
                key={item._id}
                item={item}
                onPress={() => handleProductPress(item)}
              />
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
};

export default ProductsGrid;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f3f6",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f1f3f6",
  },
  categoryBanner: {
    backgroundColor: "#2874f0",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  categoryBannerText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  clearFilterButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 4,
  },
  clearFilterText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  section: {
    marginTop: 12,
    backgroundColor: "#fff",
    paddingVertical: 12,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#212121",
  },
  sectionAction: {
    fontSize: 14,
    color: "#2874f0",
    fontWeight: "600",
  },
  categoriesContainer: {
    paddingHorizontal: 8,
  },
  categoryItem: {
    alignItems: "center",
    marginHorizontal: 8,
    width: 70,
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#f1f3f6",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
  },
  categoryIconSelected: {
    backgroundColor: "#2874f0",
  },
  categoryEmoji: {
    fontSize: 28,
  },
  categoryText: {
    fontSize: 12,
    color: "#212121",
    textAlign: "center",
  },
  categoryTextSelected: {
    color: "#2874f0",
    fontWeight: "bold",
  },
  offersContainer: {
    paddingHorizontal: 12,
  },
  offerCard: {
    width: 140,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
    padding: 12,
    justifyContent: "center",
  },
  offerTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#212121",
    marginBottom: 4,
  },
  offerSubtitle: {
    fontSize: 12,
    color: "#666",
  },
  dealTimer: {
    backgroundColor: "#fff9e6",
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginHorizontal: 12,
    borderRadius: 6,
    marginBottom: 12,
  },
  timerText: {
    fontSize: 14,
    color: "#ff6f00",
    fontWeight: "600",
  },
  productsRow: {
    paddingHorizontal: 12,
  },
  productsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 6,
  },
  productCard: {
    width: (width - 36) / 2,
    backgroundColor: "#fff",
    borderRadius: 8,
    margin: 6,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  productImageContainer: {
    position: "relative",
    width: "100%",
    height: 180,
    backgroundColor: "#f8f8f8",
  },
  productImage: {
    width: "100%",
    height: "100%",
  },
  discountBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: "#ff6f00",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  discountText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
  productInfo: {
    padding: 10,
  },
  productName: {
    fontSize: 13,
    color: "#212121",
    marginBottom: 6,
    height: 34,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#212121",
    marginRight: 6,
  },
  originalPrice: {
    fontSize: 12,
    color: "#878787",
    textDecorationLine: "line-through",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  rating: {
    fontSize: 11,
    color: "#388e3c",
    fontWeight: "600",
    marginRight: 4,
  },
  reviews: {
    fontSize: 11,
    color: "#878787",
  },
  brandBanner: {
    backgroundColor: "#2874f0",
    padding: 20,
    marginTop: 12,
    alignItems: "center",
  },
  brandBannerText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 4,
  },
  brandBannerSubtext: {
    fontSize: 14,
    color: "#fff",
  },
  emptyContainer: {
    backgroundColor: "#fff",
    marginTop: 12,
    padding: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    marginBottom: 24,
    textAlign: "center",
  },
  clearFilterButtonLarge: {
    backgroundColor: "#2874f0",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 6,
  },
  clearFilterButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});
