import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import {
  getCartItems,
  removeCartItems,
  selectCartItems,
  selectedCartloading,
} from "../../redux/userSlices/cartSlice";

const CartItem = ({ item, onRemove, onUpdateQuantity }) => {
  const handleDecrease = () => {
    if (item.quantity > 1) {
      onUpdateQuantity(item.productId._id, item.quantity - 1);
    }
  };

  const handleIncrease = () => {
    onUpdateQuantity(item.productId._id, item.quantity + 1);
  };

  const product = item.productId;

  return (
    <View style={styles.cartItem}>
      <Image
        source={{ uri: product.image[0] }}
        style={styles.itemImage}
        resizeMode="cover"
      />
      <View style={styles.itemDetails}>
        <Text style={styles.itemName} numberOfLines={2}>
          {product.name}
        </Text>

        <View style={styles.priceContainer}>
          <Text style={styles.itemPrice}>₹{product.price}</Text>
          <Text style={styles.itemOriginalPrice}>
            ₹{Math.floor(product.price * 1.25)}
          </Text>
          <Text style={styles.itemDiscount}>20% off</Text>
        </View>

        <View style={styles.itemActions}>
          <View style={styles.quantityContainer}>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={handleDecrease}
            >
              <Text style={styles.quantityButtonText}>-</Text>
            </TouchableOpacity>
            <View style={styles.quantityDisplay}>
              <Text style={styles.quantityText}>{item.quantity}</Text>
            </View>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={handleIncrease}
            >
              <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.removeButton}
            onPress={() => onRemove(product._id)}
          >
            <Text style={styles.removeButtonText}>REMOVE</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const PriceDetails = ({ subtotal, discount, deliveryFee, total }) => (
  <View style={styles.priceDetails}>
    <Text style={styles.priceDetailsTitle}>PRICE DETAILS</Text>
    <View style={styles.divider} />

    <View style={styles.priceRow}>
      <Text style={styles.priceLabel}>Price ({subtotal.items} items)</Text>
      <Text style={styles.priceValue}>₹{subtotal.amount}</Text>
    </View>

    <View style={styles.priceRow}>
      <Text style={styles.priceLabel}>Discount</Text>
      <Text style={styles.discountValue}>-₹{discount}</Text>
    </View>

    <View style={styles.priceRow}>
      <Text style={styles.priceLabel}>Delivery Charges</Text>
      {deliveryFee === 0 ? (
        <Text style={styles.freeDelivery}>FREE</Text>
      ) : (
        <Text style={styles.priceValue}>₹{deliveryFee}</Text>
      )}
    </View>

    <View style={styles.divider} />

    <View style={styles.priceRow}>
      <Text style={styles.totalLabel}>Total Amount</Text>
      <Text style={styles.totalValue}>₹{total}</Text>
    </View>

    <View style={styles.divider} />

    <Text style={styles.savingsText}>
      You will save ₹{discount} on this order
    </Text>
  </View>
);

const EmptyCart = () => (
  <View style={styles.emptyCart}>
    <Text style={styles.emptyCartIcon}>🛒</Text>
    <Text style={styles.emptyCartTitle}>Your cart is empty!</Text>
    <Text style={styles.emptyCartText}>Add items to it now</Text>
    <TouchableOpacity style={styles.shopNowButton}>
      <Text style={styles.shopNowButtonText}>Shop Now</Text>
    </TouchableOpacity>
  </View>
);

export default function CartPage() {
  const dispatch = useDispatch();
  const { cartItems } = useSelector(selectCartItems);
  const loading = useSelector(selectedCartloading);

  useEffect(() => {
    dispatch(getCartItems());
  }, [dispatch]);

  const handleRemove = (productId) => {
    dispatch(removeCartItems({ productId, quantity: 0 })).then(() => {
      dispatch(getCartItems());
    });
  };

  const handleUpdateQuantity = (productId, quantity) => {
    dispatch(removeCartItems({ productId, quantity })).then(() => {
      dispatch(getCartItems());
    });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2874f0" />
      </View>
    );
  }

  if (!cartItems || cartItems.length === 0) {
    return <EmptyCart />;
  }

  const subtotal = cartItems.reduce(
    (acc, item) => ({
      items: acc.items + item.quantity,
      amount: acc.amount + item.productId.price * item.quantity,
    }),
    { items: 0, amount: 0 }
  );

  const discount = Math.floor(subtotal.amount * 0.2);
  const deliveryFee = subtotal.amount > 499 ? 0 : 40;
  const total = subtotal.amount - discount + deliveryFee;

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Delivery Address Section */}
        <View style={styles.addressSection}>
          <View style={styles.addressHeader}>
            <Text style={styles.addressTitle}>Deliver to:</Text>
            <TouchableOpacity>
              <Text style={styles.changeButton}>CHANGE</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.addressName}>John Doe, 110001</Text>
          <Text style={styles.addressText} numberOfLines={2}>
            123 Main Street, Sector 5, New Delhi
          </Text>
        </View>

        {/* Available Offers */}
        <View style={styles.offersSection}>
          <Text style={styles.offerTitle}>🎁 Available Offers</Text>
          <Text style={styles.offerText}>
            10% Instant Discount on HDFC Bank Cards
          </Text>
        </View>

        {/* Cart Items */}
        <View style={styles.cartItemsSection}>
          <Text style={styles.cartItemsTitle}>
            My Cart ({cartItems.length})
          </Text>
          {cartItems.map((item) => (
            <CartItem
              key={item.productId._id}
              item={item}
              onRemove={handleRemove}
              onUpdateQuantity={handleUpdateQuantity}
            />
          ))}
        </View>

        {/* Price Details */}
        <PriceDetails
          subtotal={subtotal}
          discount={discount}
          deliveryFee={deliveryFee}
          total={total}
        />

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Bottom Checkout Bar */}
      <View style={styles.checkoutBar}>
        <View style={styles.totalContainer}>
          <Text style={styles.checkoutTotal}>₹{total}</Text>
          <TouchableOpacity>
            <Text style={styles.viewDetails}>View Details</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.checkoutButton}>
          <Text style={styles.checkoutButtonText}>PLACE ORDER</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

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
  scrollView: {
    flex: 1,
  },
  addressSection: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 8,
  },
  addressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  addressTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#212121",
  },
  changeButton: {
    fontSize: 14,
    color: "#2874f0",
    fontWeight: "600",
  },
  addressName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#212121",
    marginBottom: 4,
  },
  addressText: {
    fontSize: 14,
    color: "#666",
  },
  offersSection: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 8,
  },
  offerTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#212121",
    marginBottom: 8,
  },
  offerText: {
    fontSize: 13,
    color: "#388e3c",
  },
  cartItemsSection: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 8,
  },
  cartItemsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#212121",
    marginBottom: 16,
  },
  cartItem: {
    flexDirection: "row",
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  itemImage: {
    width: 100,
    height: 120,
    borderRadius: 4,
    backgroundColor: "#f8f8f8",
  },
  itemDetails: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 14,
    color: "#212121",
    marginBottom: 8,
    lineHeight: 20,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#212121",
    marginRight: 8,
  },
  itemOriginalPrice: {
    fontSize: 14,
    color: "#878787",
    textDecorationLine: "line-through",
    marginRight: 8,
  },
  itemDiscount: {
    fontSize: 12,
    color: "#388e3c",
    fontWeight: "600",
  },
  itemActions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 4,
  },
  quantityButton: {
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  quantityButtonText: {
    fontSize: 18,
    color: "#212121",
    fontWeight: "600",
  },
  quantityDisplay: {
    paddingHorizontal: 16,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: "#e0e0e0",
    height: 32,
    justifyContent: "center",
  },
  quantityText: {
    fontSize: 14,
    color: "#212121",
    fontWeight: "600",
  },
  removeButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  removeButtonText: {
    fontSize: 14,
    color: "#212121",
    fontWeight: "600",
  },
  priceDetails: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 8,
  },
  priceDetailsTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#878787",
    marginBottom: 12,
  },
  divider: {
    height: 1,
    backgroundColor: "#f0f0f0",
    marginVertical: 12,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  priceLabel: {
    fontSize: 14,
    color: "#212121",
  },
  priceValue: {
    fontSize: 14,
    color: "#212121",
  },
  discountValue: {
    fontSize: 14,
    color: "#388e3c",
  },
  freeDelivery: {
    fontSize: 14,
    color: "#388e3c",
    fontWeight: "600",
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#212121",
  },
  totalValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#212121",
  },
  savingsText: {
    fontSize: 14,
    color: "#388e3c",
    fontWeight: "600",
  },
  emptyCart: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  emptyCartIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  emptyCartTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#212121",
    marginBottom: 8,
  },
  emptyCartText: {
    fontSize: 14,
    color: "#878787",
    marginBottom: 24,
  },
  shopNowButton: {
    backgroundColor: "#2874f0",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 2,
  },
  shopNowButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  checkoutBar: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  totalContainer: {
    flex: 1,
  },
  checkoutTotal: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#212121",
  },
  viewDetails: {
    fontSize: 12,
    color: "#2874f0",
    marginTop: 2,
  },
  checkoutButton: {
    backgroundColor: "#fb641b",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 2,
  },
  checkoutButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  bottomSpacer: {
    height: 20,
  },
});
