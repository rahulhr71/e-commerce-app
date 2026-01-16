import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MainTabs from "./navigation/MainTabs";
import LoginScreen from "./screens/auth/LoginScreen";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Productdetails from "./screens/product/ProductDetails";
import DealsScreen from "./screens/product/DealsScreen";
import TrendingProducts from "./screens/product/TrendingProducts";
import NotificationScreen from "./screens/notifications/NotificationScreen";
import OrderDetailsScreen from "./screens/orders/OrderDetailsScreen";
import PaymentStatusScreen from "./screens/payments/PaymentStatusScreen";
import TrackOrderScreen from "./screens/orders/TrackOrderScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="MainTabs" component={MainTabs} />

          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{
              presentation: "modal",
              gestureEnabled: true,
            }}
          />
          <Stack.Screen
            name="productDetails"
            component={Productdetails}
            options={{
              presentation: "modal",
              gestureEnabled: true,
            }}
          />
          <Stack.Screen
            name="Deals"
            component={DealsScreen}
            options={{
              presentation: "modal",
            }}
          />
          <Stack.Screen
            name="TrendingProducts"
            component={TrendingProducts}
            options={{
              presentation: "modal",
            }}
          />
          <Stack.Screen
            name="Notifications"
            component={NotificationScreen}
            options={{
              headerShown: false, // We have custom header
            }}
          />
          <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} />
          <Stack.Screen name="TrackOrder" component={TrackOrderScreen} />
          <Stack.Screen name="PaymentStatus" component={PaymentStatusScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
