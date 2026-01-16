import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import {
  getToken,
  saveToken,
  removeToken,
} from "../../utils/authToken/saveToken";
import api from "../../api/axiosInstance";

const API_URL = "YOUR_API_BASE_URL"; // Replace with your API URL

// Profile Page Component
const ProfilePage = ({ onLogout, userData }) => {
  const navigation = useNavigation();

  const menuItems = [
    {
      id: 1,
      icon: "📦",
      title: "My Orders",
      subtitle: "Check your order status",
      screen: "Orders",
    },
    {
      id: 2,
      icon: "❤️",
      title: "Wishlist",
      subtitle: "Your saved items",
      screen: "Wishlist",
    },
    {
      id: 3,
      icon: "🔔",
      title: "Notifications",
      subtitle: "View all notifications",
      screen: "Notifications",
    },
    {
      id: 4,
      icon: "🎁",
      title: "Rewards",
      subtitle: "Coupons & Gift Cards",
      screen: "Rewards",
    },
    {
      id: 5,
      icon: "💳",
      title: "Payment Methods",
      subtitle: "Saved cards & wallets",
      screen: "PaymentMethods",
    },
    {
      id: 6,
      icon: "📍",
      title: "Addresses",
      subtitle: "Manage delivery addresses",
      screen: "Addresses",
    },
    {
      id: 7,
      icon: "⚙️",
      title: "Settings",
      subtitle: "App preferences",
      screen: "Settings",
    },
    {
      id: 8,
      icon: "📞",
      title: "Help Center",
      subtitle: "Customer support",
      screen: "HelpCenter",
    },
    {
      id: 9,
      icon: "ℹ️",
      title: "About",
      subtitle: "Terms & Privacy Policy",
      screen: "About",
    },
  ];

  const handleMenuPress = (item) => {
    if (item.screen) {
      navigation.navigate(item.screen);
    } else {
      Alert.alert(
        "Coming Soon",
        `${item.title} feature will be available soon`
      );
    }
  };

  const getInitials = (name) => {
    if (!name) return "U";
    const names = name.split(" ");
    if (names.length >= 2) {
      return (names[0][0] + names[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["bottom"]}>
      <ScrollView
        style={styles.profileContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.profileAvatarContainer}>
            <View style={styles.profileAvatar}>
              <Text style={styles.profileAvatarText}>
                {getInitials(userData?.name)}
              </Text>
            </View>
          </View>
          <Text style={styles.profileName}>
            {userData?.name || "Guest User"}
          </Text>
          <Text style={styles.profileEmail}>
            {userData?.email || "No email provided"}
          </Text>
          {userData?.phone && (
            <Text style={styles.profilePhone}>{userData.phone}</Text>
          )}
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{userData?.ordersCount || 0}</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{userData?.wishlistCount || 0}</Text>
            <Text style={styles.statLabel}>Wishlist</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>₹{userData?.credits || 0}</Text>
            <Text style={styles.statLabel}>Credits</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={() => handleMenuPress(item)}
            >
              <View style={styles.menuLeft}>
                <Text style={styles.menuIcon}>{item.icon}</Text>
                <View style={styles.menuTextContainer}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                </View>
              </View>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
          <Text style={styles.logoutButtonText}>LOGOUT</Text>
        </TouchableOpacity>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

// Login/Signup Page Component
const AuthPage = ({ onLogin }) => {
  const navigation = useNavigation();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    if (isLogin) {
      // Login logic
      if (!email || !password) {
        Alert.alert("Error", "Please fill all fields");
        return;
      }

      setLoading(true);
      try {
        const payload = {
          email: email.toLowerCase().trim(),
          password: password,
        };

        const response = await api.post(`/user/login`, payload);

        if (response.data.success) {
          await saveToken(response.data.token);
          Alert.alert("Success", "Login successful!");
          onLogin();
        } else {
          Alert.alert("Error", response.data.message || "Login failed");
        }
      } catch (error) {
        console.error("Login error:", error);
        Alert.alert(
          "Error",
          error.response?.data?.message || "Login failed. Please try again."
        );
      } finally {
        setLoading(false);
      }
    } else {
      // Signup logic
      if (!name || !email || !phone || !password) {
        Alert.alert("Error", "Please fill all fields");
        return;
      }

      if (password.length < 6) {
        Alert.alert("Error", "Password must be at least 6 characters");
        return;
      }

      setLoading(true);
      try {
        const payload = {
          name: name.trim(),
          email: email.toLowerCase().trim(),
          phone: phone.trim(),
          password: password,
        };

        const response = await api.post(`/user/register`, payload);

        if (response.data.success) {
          await saveToken(response.data.token);
          Alert.alert("Success", "Account created successfully!");
          onLogin();
        } else {
          Alert.alert("Error", response.data.message || "Signup failed");
        }
      } catch (error) {
        console.error("Signup error:", error);
        Alert.alert(
          "Error",
          error.response?.data?.message || "Signup failed. Please try again."
        );
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["bottom"]}>
      <ScrollView
        style={styles.authContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Logo/Header */}
        <View style={styles.authHeader}>
          <Text style={styles.authLogo}>🛍️</Text>
          <Text style={styles.authTitle}>
            {isLogin ? "Login" : "Create Account"}
          </Text>
          <Text style={styles.authSubtitle}>
            {isLogin
              ? "Get access to your orders, wishlist and recommendations"
              : "Sign up for exclusive offers and faster checkout"}
          </Text>
        </View>

        {/* Form */}
        <View style={styles.formContainer}>
          {!isLogin && (
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Full Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your name"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
              />
            </View>
          )}

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {!isLogin && (
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Phone Number</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your phone number"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
            </View>
          )}

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          {isLogin && (
            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.authButton}
            onPress={handleAuth}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.authButtonText}>
                {isLogin ? "LOGIN" : "SIGN UP"}
              </Text>
            )}
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Login Buttons */}
          <TouchableOpacity
            style={styles.socialButton}
            onPress={() =>
              Alert.alert("Coming Soon", "Google login coming soon")
            }
          >
            <Text style={styles.socialIcon}>G</Text>
            <Text style={styles.socialButtonText}>Continue with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.socialButton}
            onPress={() =>
              Alert.alert("Coming Soon", "Facebook login coming soon")
            }
          >
            <Text style={styles.socialIcon}>f</Text>
            <Text style={styles.socialButtonText}>Continue with Facebook</Text>
          </TouchableOpacity>

          {/* Switch Auth Mode */}
          <View style={styles.switchAuthContainer}>
            <Text style={styles.switchAuthText}>
              {isLogin ? "New to App?" : "Already have an account?"}
            </Text>
            <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
              <Text style={styles.switchAuthLink}>
                {isLogin ? "Create Account" : "Login"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Terms */}
        <Text style={styles.termsText}>
          By continuing, you agree to our{" "}
          <Text style={styles.termsLink}>Terms of Service</Text> and{" "}
          <Text style={styles.termsLink}>Privacy Policy</Text>
        </Text>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

// Main Component
export default function Profile() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = await getToken();
      if (token) {
        setIsAuthenticated(true);
        await fetchUserData(token);
      } else {
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error("Error checking auth:", error);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserData = async (token) => {
    try {
      const response = await axios.get(`${API_URL}/user/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        setUserData(response.data.user);
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  const handleLogin = async () => {
    setIsAuthenticated(true);
    const token = await getToken();
    if (token) {
      await fetchUserData(token);
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Logout",
          onPress: async () => {
            await removeToken();
            setIsAuthenticated(false);
            setUserData(null);
          },
          style: "destructive",
        },
      ],
      { cancelable: true }
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2874f0" />
      </View>
    );
  }

  return isAuthenticated ? (
    <ProfilePage onLogout={handleLogout} userData={userData} />
  ) : (
    <AuthPage onLogin={handleLogin} />
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f1f3f6",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f1f3f6",
  },
  // Profile Styles
  profileContainer: {
    flex: 1,
    backgroundColor: "#f1f3f6",
  },
  profileHeader: {
    backgroundColor: "#2874f0",
    padding: 30,
    alignItems: "center",
  },
  profileAvatarContainer: {
    marginBottom: 15,
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  profileAvatarText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2874f0",
  },
  profileName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 5,
  },
  profileEmail: {
    fontSize: 14,
    color: "#e8f1ff",
    marginBottom: 3,
  },
  profilePhone: {
    fontSize: 14,
    color: "#e8f1ff",
  },
  statsContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 20,
    marginBottom: 8,
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#212121",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#878787",
  },
  statDivider: {
    width: 1,
    backgroundColor: "#e0e0e0",
  },
  menuContainer: {
    backgroundColor: "#fff",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  menuIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  menuTextContainer: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#212121",
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 12,
    color: "#878787",
  },
  menuArrow: {
    fontSize: 24,
    color: "#c0c0c0",
  },
  logoutButton: {
    backgroundColor: "#fff",
    margin: 16,
    padding: 16,
    borderRadius: 2,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  logoutButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#d32f2f",
  },
  // Auth Styles
  authContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  authHeader: {
    alignItems: "center",
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  authLogo: {
    fontSize: 60,
    marginBottom: 20,
  },
  authTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#212121",
    marginBottom: 10,
  },
  authSubtitle: {
    fontSize: 14,
    color: "#878787",
    textAlign: "center",
    paddingHorizontal: 20,
  },
  formContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#212121",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 2,
    padding: 12,
    fontSize: 15,
    color: "#212121",
  },
  forgotPassword: {
    alignSelf: "flex-end",
    marginBottom: 20,
  },
  forgotPasswordText: {
    fontSize: 13,
    color: "#2874f0",
  },
  authButton: {
    backgroundColor: "#fb641b",
    padding: 16,
    borderRadius: 2,
    alignItems: "center",
    marginBottom: 20,
  },
  authButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#e0e0e0",
  },
  dividerText: {
    marginHorizontal: 15,
    fontSize: 14,
    color: "#878787",
  },
  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 2,
    padding: 12,
    marginBottom: 12,
  },
  socialIcon: {
    fontSize: 20,
    marginRight: 10,
    fontWeight: "bold",
  },
  socialButtonText: {
    fontSize: 14,
    color: "#212121",
    fontWeight: "600",
  },
  switchAuthContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
    marginBottom: 10,
  },
  switchAuthText: {
    fontSize: 14,
    color: "#878787",
    marginRight: 5,
  },
  switchAuthLink: {
    fontSize: 14,
    color: "#2874f0",
    fontWeight: "600",
  },
  termsText: {
    fontSize: 12,
    color: "#878787",
    textAlign: "center",
    paddingHorizontal: 40,
    marginTop: 20,
    lineHeight: 18,
  },
  termsLink: {
    color: "#2874f0",
  },
  bottomSpacer: {
    height: 30,
  },
});
