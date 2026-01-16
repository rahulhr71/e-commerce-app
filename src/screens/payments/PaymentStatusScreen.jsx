import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import axios from "axios";

import { styles } from "./sharedCss.jsx";
import api from "../../api/axiosInstance.js";

const PaymentStatusScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { orderId } = route.params;

  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPaymentStatus();
  }, [orderId]);

  const fetchPaymentStatus = async () => {
    try {
      const response = await api.get(`/payment`);
      setPayment(response.data);
    } catch (error) {
      console.error("Error fetching payment:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2874f0" />
        </View>
      </SafeAreaView>
    );
  }

  const isSuccess = payment?.status === "success";

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Payment Status</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Status Icon */}
        <View style={styles.statusIconContainer}>
          <Text style={styles.statusIcon}>{isSuccess ? "✓" : "✕"}</Text>
        </View>

        {/* Status Message */}
        <Text style={styles.paymentStatusTitle}>
          {isSuccess ? "Payment Successful!" : "Payment Failed"}
        </Text>
        <Text style={styles.paymentStatusSubtitle}>
          {isSuccess
            ? "Your payment has been processed successfully"
            : "We couldn't process your payment. Please try again."}
        </Text>

        {/* Payment Details */}
        <View style={styles.paymentDetailsCard}>
          <View style={styles.paymentRow}>
            <Text style={styles.paymentLabel}>Amount Paid</Text>
            <Text style={styles.paymentAmount}>₹{payment?.amount}</Text>
          </View>
          <View style={styles.paymentRow}>
            <Text style={styles.paymentLabel}>Payment Method</Text>
            <Text style={styles.paymentValue}>{payment?.method}</Text>
          </View>
          <View style={styles.paymentRow}>
            <Text style={styles.paymentLabel}>Transaction ID</Text>
            <Text style={styles.paymentValue}>{payment?.transactionId}</Text>
          </View>
          <View style={styles.paymentRow}>
            <Text style={styles.paymentLabel}>Date & Time</Text>
            <Text style={styles.paymentValue}>
              {new Date(payment?.timestamp).toLocaleString()}
            </Text>
          </View>
          <View style={styles.paymentRow}>
            <Text style={styles.paymentLabel}>Order ID</Text>
            <Text style={styles.paymentValue}>#{payment?.orderNumber}</Text>
          </View>
        </View>

        {/* Action Buttons */}
        {isSuccess ? (
          <View style={styles.actionContainer}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() =>
                navigation.navigate("OrderDetails", { orderId: orderId })
              }
            >
              <Text style={styles.primaryButtonText}>View Order</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => navigation.navigate("Home")}
            >
              <Text style={styles.secondaryButtonText}>Continue Shopping</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.downloadButton}>
              <Text style={styles.downloadButtonText}>📄 Download Receipt</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.actionContainer}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => navigation.navigate("Checkout")}
            >
              <Text style={styles.primaryButtonText}>Retry Payment</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => navigation.navigate("Home")}
            >
              <Text style={styles.secondaryButtonText}>Back to Home</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};
export default PaymentStatusScreen;
