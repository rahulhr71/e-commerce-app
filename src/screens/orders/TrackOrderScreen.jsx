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

import { styles } from "../payments/sharedCss.jsx";

const TrackOrderScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { orderId } = route.params;

  const [tracking, setTracking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrackingInfo();
  }, [orderId]);

  const fetchTrackingInfo = async () => {
    try {
      const response = await axios.get(`${API_URL}/orders/${orderId}/track`);
      setTracking(response.data);
    } catch (error) {
      console.error("Error fetching tracking:", error);
    } finally {
      setLoading(false);
    }
  };

  const trackingSteps = [
    { id: 1, title: "Order Confirmed", status: "completed" },
    { id: 2, title: "Packed", status: "completed" },
    { id: 3, title: "Shipped", status: "current" },
    { id: 4, title: "Out for Delivery", status: "pending" },
    { id: 5, title: "Delivered", status: "pending" },
  ];

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2874f0" />
        </View>
      </SafeAreaView>
    );
  }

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
          <Text style={styles.headerTitle}>Track Order</Text>
          <Text style={styles.headerSubtitle}>#{tracking?.orderNumber}</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Current Status */}
        <View style={styles.currentStatusCard}>
          <Text style={styles.currentStatusTitle}>Current Status</Text>
          <Text style={styles.currentStatus}>Package is on the way</Text>
          <Text style={styles.expectedDelivery}>
            Expected delivery by{" "}
            {new Date(tracking?.expectedDelivery).toLocaleDateString()}
          </Text>
        </View>

        {/* Tracking Timeline */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tracking Details</Text>
          <View style={styles.timeline}>
            {trackingSteps.map((step, index) => (
              <View key={step.id} style={styles.timelineItem}>
                <View style={styles.timelineLeft}>
                  <View
                    style={[
                      styles.timelineDot,
                      step.status === "completed" &&
                        styles.timelineDotCompleted,
                      step.status === "current" && styles.timelineDotCurrent,
                    ]}
                  >
                    {step.status === "completed" && (
                      <Text style={styles.checkmark}>✓</Text>
                    )}
                  </View>
                  {index < trackingSteps.length - 1 && (
                    <View
                      style={[
                        styles.timelineLine,
                        step.status === "completed" &&
                          styles.timelineLineCompleted,
                      ]}
                    />
                  )}
                </View>
                <View style={styles.timelineContent}>
                  <Text
                    style={[
                      styles.timelineTitle,
                      step.status !== "pending" && styles.timelineTitleActive,
                    ]}
                  >
                    {step.title}
                  </Text>
                  {step.status === "current" && (
                    <Text style={styles.timelineTime}>Today, 2:30 PM</Text>
                  )}
                  {step.status === "completed" && (
                    <Text style={styles.timelineTime}>
                      {new Date().toLocaleDateString()}
                    </Text>
                  )}
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Delivery Partner Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Partner</Text>
          <View style={styles.deliveryPartnerCard}>
            <View style={styles.partnerAvatar}>
              <Text style={styles.partnerInitial}>DP</Text>
            </View>
            <View style={styles.partnerInfo}>
              <Text style={styles.partnerName}>Delivery Partner Name</Text>
              <Text style={styles.partnerPhone}>+91 98765 43210</Text>
            </View>
            <TouchableOpacity style={styles.callButton}>
              <Text style={styles.callButtonText}>📞 Call</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Delivery Address */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          <View style={styles.addressCard}>
            <Text style={styles.addressName}>{tracking?.address?.name}</Text>
            <Text style={styles.addressText}>{tracking?.address?.street}</Text>
            <Text style={styles.addressText}>
              {tracking?.address?.city}, {tracking?.address?.state}
            </Text>
          </View>
        </View>

        {/* Help Button */}
        <TouchableOpacity style={styles.helpButton}>
          <Text style={styles.helpButtonText}>Need Help?</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};
export default TrackOrderScreen;
