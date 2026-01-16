import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import AntDesign from "@expo/vector-icons/AntDesign";
import HomeScreen from "../screens/home/HomeScreen";
import Categories from "../screens/categories/Category";
import Cart from "../screens/cart/Cart";
import Profile from "../screens/profile/Profile";

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarIcon: ({ focused }) => {
          const color = focused ? "#4F46E5" : "black";

          if (route.name === "Home")
            return <AntDesign name="home" size={24} color={color} />;

          if (route.name === "Categories")
            return <AntDesign name="appstore" size={24} color={color} />;

          if (route.name === "Cart")
            return <Ionicons name="bag-outline" size={24} color={color} />;

          if (route.name === "Profile")
            return <Ionicons name="person" size={24} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Categories" component={Categories} />
      <Tab.Screen name="Cart" component={Cart} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}
