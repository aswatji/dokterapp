import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { WebView } from "react-native-webview";
import { midtransService, PaymentData } from "../Config/midtransService";
import { dbService } from "../Config/supabaseService";
import { colors } from "../util";

interface PaymentModalProps {
  visible: boolean;
  onClose: () => void;
  onSuccess: (orderId: string) => void;
  paymentData: PaymentData;
}

export default function PaymentModal({
  visible,
  onClose,
  onSuccess,
  paymentData,
}: PaymentModalProps) {
  const [loading, setLoading] = useState(false);
  const [paymentUrl, setPaymentUrl] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [pollingInterval, setPollingInterval] = useState<
    NodeJS.Timeout | number | null
  >(null);

  useEffect(() => {
    if (visible && paymentData) {
      initializePayment();
    }

    return () => {
      if (pollingInterval) {
        clearInterval(pollingInterval);
      }
    };
  }, [visible, paymentData]);

  const initializePayment = async () => {
    try {
      setLoading(true);

      // Validate midtransService is available
      if (
        !midtransService ||
        typeof midtransService.createPaymentToken !== "function"
      ) {
        throw new Error("Midtrans service is not properly initialized");
      }

      // Create payment token with Midtrans
      const response = await midtransService.createPaymentToken(paymentData);

      // Save payment to database
      const paymentRecord = {
        order_id:
          response.order_id ||
          `DOC-${Date.now()}-${paymentData.userId.substring(0, 8)}`,
        doctor_id: paymentData.doctorId,
        user_id: paymentData.userId,
        amount: paymentData.price,
        status: "pending",
        midtrans_response: response,
      };

      await dbService.createPayment(paymentRecord);

      setOrderId(paymentRecord.order_id);
      setPaymentUrl(response.redirect_url);

      // Start polling payment status
      startPollingPaymentStatus(paymentRecord.order_id);
    } catch (error) {
      console.error("Error initializing payment:", error);
      Alert.alert("Error", "Gagal memulai pembayaran. Silakan coba lagi.");
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const startPollingPaymentStatus = (orderIdToCheck: string) => {
    const interval = setInterval(async () => {
      try {
        const status = await midtransService.checkPaymentStatus(orderIdToCheck);

        // Update payment status in database
        await dbService.updatePaymentStatus(
          orderIdToCheck,
          status.transaction_status,
          status
        );

        if (
          status.transaction_status === "settlement" ||
          status.transaction_status === "capture"
        ) {
          // Payment successful
          clearInterval(interval);
          setPollingInterval(null);
          onSuccess(orderIdToCheck);
        } else if (
          status.transaction_status === "deny" ||
          status.transaction_status === "cancel" ||
          status.transaction_status === "expire" ||
          status.transaction_status === "failure"
        ) {
          // Payment failed
          clearInterval(interval);
          setPollingInterval(null);
          Alert.alert(
            "Pembayaran Gagal",
            "Pembayaran tidak berhasil. Silakan coba lagi."
          );
          onClose();
        }
      } catch (error) {
        console.error("Error checking payment status:", error);
      }
    }, 3000); // Check every 3 seconds

    setPollingInterval(interval);
  };

  const handleWebViewNavigationStateChange = (navState: any) => {
    const { url } = navState;

    // Handle deep link callbacks
    if (url.includes("dokterku://payment/finish")) {
      // Payment finished - continue polling
      return;
    } else if (url.includes("dokterku://payment/error")) {
      Alert.alert("Error", "Terjadi kesalahan saat pembayaran.");
      onClose();
    } else if (url.includes("dokterku://payment/pending")) {
      // Payment pending - continue polling
      return;
    }
  };

  const handleCancel = async () => {
    try {
      if (orderId) {
        await midtransService.cancelPayment(orderId);
        await dbService.updatePaymentStatus(orderId, "cancel");
      }

      if (pollingInterval) {
        clearInterval(pollingInterval);
      }

      onClose();
    } catch (error) {
      console.error("Error canceling payment:", error);
      onClose();
    }
  };

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleCancel}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Pembayaran Konsultasi</Text>
          <TouchableOpacity onPress={handleCancel} style={styles.closeButton}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.loadingText}>Mempersiapkan pembayaran...</Text>
          </View>
        ) : paymentUrl ? (
          <WebView
            source={{ uri: paymentUrl }}
            style={styles.webview}
            onNavigationStateChange={handleWebViewNavigationStateChange}
            startInLoadingState={true}
            renderLoading={() => (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.primary} />
              </View>
            )}
          />
        ) : (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>
              Gagal memuat halaman pembayaran
            </Text>
            <TouchableOpacity
              onPress={initializePayment}
              style={styles.retryButton}
            >
              <Text style={styles.retryText}>Coba Lagi</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Total: Rp {paymentData.price?.toLocaleString("id-ID")}
          </Text>
          <Text style={styles.statusText}>Status: Menunggu pembayaran...</Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.white,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.text.primary,
  },
  closeButton: {
    padding: 8,
  },
  closeText: {
    fontSize: 20,
    color: colors.text.secondary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: colors.text.secondary,
  },
  webview: {
    flex: 1,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: colors.text.secondary,
    textAlign: "center",
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.white,
  },
  footerText: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.text.primary,
    textAlign: "center",
  },
  statusText: {
    fontSize: 14,
    color: colors.text.secondary,
    textAlign: "center",
    marginTop: 4,
  },
});
