// Midtrans Payment Service
export interface PaymentData {
  doctorId: string;
  doctorName: string;
  price: number;
  userId: string;
  userName: string;
  userEmail: string;
}

export interface MidtransResponse {
  token: string;
  redirect_url: string;
  transaction_status?: string;
  order_id?: string;
}

export interface PaymentStatus {
  order_id: string;
  transaction_status: string;
  payment_type?: string;
  gross_amount?: string;
  transaction_time?: string;
}

export const midtransService = {
  // Base configuration
  serverKey: process.env.EXPO_PUBLIC_MIDTRANS_SERVER_KEY || "your-server-key",
  clientKey: process.env.EXPO_PUBLIC_MIDTRANS_CLIENT_KEY || "your-client-key",
  isProduction: process.env.EXPO_PUBLIC_MIDTRANS_PRODUCTION === "true",

  get snapUrl() {
    return this.isProduction
      ? "https://app.midtrans.com/snap/v1/transactions"
      : "https://app.sandbox.midtrans.com/snap/v1/transactions";
  },

  get coreApiUrl() {
    return this.isProduction
      ? "https://api.midtrans.com/v2"
      : "https://api.sandbox.midtrans.com/v2";
  },

  // Create payment token using Snap API
  async createPaymentToken(
    paymentData: PaymentData
  ): Promise<MidtransResponse> {
    try {
      // Validate input
      if (!paymentData.price || paymentData.price <= 0) {
        throw new Error("Invalid price amount");
      }

      if (!paymentData.userEmail || !paymentData.userName) {
        throw new Error("Customer details are required");
      }

      // Generate a shorter order ID (max 50 chars for Midtrans)
      const timestamp = Date.now().toString();
      const userIdShort = paymentData.userId.substring(0, 8); // Take first 8 chars of userId
      const orderId = `DOC-${timestamp}-${userIdShort}`;

      const parameter = {
        transaction_details: {
          order_id: orderId,
          gross_amount: paymentData.price,
        },
        customer_details: {
          first_name: paymentData.userName,
          email: paymentData.userEmail,
        },
        item_details: [
          {
            id: paymentData.doctorId,
            price: paymentData.price,
            quantity: 1,
            name: `Konsultasi dengan ${paymentData.doctorName}`,
          },
        ],
        enabled_payments: [
          "credit_card",
          "bca_va",
          "bni_va",
          "bri_va",
          "other_va",
          "gopay",
          "shopeepay",
        ],
        credit_card: {
          secure: true,
        },
      };

      console.log(
        "Creating payment with data:",
        JSON.stringify(parameter, null, 2)
      );
      console.log(
        "Using server key:",
        this.serverKey ? this.serverKey.substring(0, 10) + "..." : "NOT SET"
      );
      console.log("Snap URL:", this.snapUrl);

      // Validate server key
      if (!this.serverKey || this.serverKey === "your-server-key") {
        throw new Error(
          "Midtrans server key is not configured. Please set EXPO_PUBLIC_MIDTRANS_SERVER_KEY in .env file"
        );
      }

      const response = await fetch(this.snapUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${btoa(this.serverKey + ":")}`,
          Accept: "application/json",
        },
        body: JSON.stringify(parameter),
      });

      console.log("Response status:", response.status);
      console.log("Response headers:", response.headers);

      const responseText = await response.text();
      console.log("Raw response:", responseText);

      let result;
      try {
        result = JSON.parse(responseText);
      } catch (parseError) {
        console.error("Failed to parse response as JSON:", parseError);
        throw new Error(`Invalid JSON response: ${responseText}`);
      }

      if (!response.ok) {
        const errorMsg = result.error_messages
          ? Array.isArray(result.error_messages)
            ? result.error_messages.join(", ")
            : result.error_messages
          : result.message || `HTTP ${response.status}`;
        throw new Error(`Midtrans API error: ${errorMsg}`);
      }

      return {
        token: result.token,
        redirect_url: result.redirect_url,
        order_id: orderId,
      };
    } catch (error) {
      console.error("Error creating payment token:", error);
      throw error;
    }
  },

  // Check payment status
  async checkPaymentStatus(orderId: string): Promise<PaymentStatus> {
    try {
      const response = await fetch(`${this.coreApiUrl}/${orderId}/status`, {
        method: "GET",
        headers: {
          Authorization: `Basic ${btoa(this.serverKey + ":")}`,
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Error checking payment status:", error);
      throw error;
    }
  },

  // Cancel payment
  async cancelPayment(orderId: string): Promise<any> {
    try {
      const response = await fetch(`${this.coreApiUrl}/${orderId}/cancel`, {
        method: "POST",
        headers: {
          Authorization: `Basic ${btoa(this.serverKey + ":")}`,
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Error canceling payment:", error);
      throw error;
    }
  },
};
