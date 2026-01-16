import { useEffect, useState } from "react";
import { StyleSheet, TextInput, View, Text, Pressable } from "react-native";
import { useFonts } from "expo-font";
import { loginSchema } from "../../utils/validations/login";
import { email, z } from "zod";
import { useDispatch } from "react-redux";
import { loginUser } from "../../redux/userSlices/authSlice";
import { getToken } from "../../utils/authToken/saveToken";
import Footer from "../../components/Footer";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import api from "../../api/axiosInstance";
export default function LoginScreen() {
  const [Email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [token, setToken] = useState(null);
  const [fontsLoaded] = useFonts({
    Prata: require("../../assets/fonts/Prata-Regular.ttf"),
  });
  useEffect(() => {
    const loadToken = async () => {
      const storedToken = await getToken();
      setToken(storedToken);
    };
    loadToken();
  }, []);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const handleSubmit = async () => {
    try {
      loginSchema.parse({ Email, password });
      setError("");
      const payload = {
        email: Email,
        password: password,
      };

      const resultAction = await api.post("/user/login", payload);
      console.log(resultAction);

      if (resultAction.data.success) {
        setToken(resultAction.data.token);

        navigation.navigate("Home");
      }
    } catch (err) {
      if (err instanceof z.ZodError) {
        setError(err.issues[0].message);
      }
    }
  };
  if (!fontsLoaded) return null;
  return (
    <View style={style1.container}>
      <View
        style={{
          alignItems: "center",
          justifyContent: "center",
          padding: 20,
          flexDirection: "row",
        }}
      >
        <Text
          style={{
            fontSize: 30,
            fontFamily: "Prata",
            marginEnd: 10,
          }}
        >
          Login
        </Text>
        <View
          style={{
            height: 1.5,
            width: 32,
            backgroundColor: "#1f2937",
          }}
        />
      </View>

      <Text style={style1.label}>Enter your Email</Text>

      <TextInput
        keyboardType="email-address"
        autoCapitalize="none"
        style={style1.input}
        placeholder="Email"
        placeholderTextColor="#999"
        value={Email}
        onChangeText={setEmail}
      />

      <View style={{ height: 15 }} />
      <Text style={style1.label}>Enter your Password</Text>

      <TextInput
        style={style1.input}
        placeholder="Password"
        secureTextEntry
        placeholderTextColor="#999"
        value={password}
        onChangeText={setPassword}
      />
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Text style={{ fontSize: 12, marginBottom: 8, color: "black" }}>
          Forgot Your Passsword ?
        </Text>
        <Text style={{ fontSize: 12, marginBottom: 8, color: "black" }}>
          Create Account
        </Text>
      </View>
      {error ? (
        <Text style={{ color: "red", marginVertical: 10 }}>{error}</Text>
      ) : null}
      <View style={{ height: 15 }} />
      <Pressable onPress={handleSubmit} style={style1.loginButton}>
        <Text style={style1.btnText}>Sign In</Text>
      </Pressable>
      <Footer />
    </View>
  );
}

const style1 = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  label: {
    fontSize: 12,
    marginBottom: 8,
    color: "black",
    fontFamily: "Prata",
  },
  input: {
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 1,
  },
  output: {
    fontSize: 16,
    color: "green",
  },
  logo: {
    width: 150,
    height: 150,
  },
  loginButton: {
    backgroundColor: "black",
  },
  btnText: {
    color: "white",
    padding: 10,
    textAlign: "center",
    fontSize: 16,
  },
});
