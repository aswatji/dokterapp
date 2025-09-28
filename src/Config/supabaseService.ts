import { supabase } from "./supabaseConfig";

// Authentication Service
export const authService = {
  async signUp(email: string, password: string, userData: any) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: userData,
      },
    });

    if (error) throw error;
    return data;
  },

  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return data;
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  async getCurrentUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return user;
  },

  async updateProfile(updates: any) {
    const { data, error } = await supabase.auth.updateUser({
      data: updates,
    });

    if (error) throw error;
    return data;
  },

  async updatePassword(password: string) {
    const { data, error } = await supabase.auth.updateUser({
      password,
    });

    if (error) throw error;
    return data;
  },

  // Ensure user exists in database
  async ensureUserExists(userId?: string, email?: string) {
    try {
      // Always get current authenticated user first
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser();

      if (!authUser) {
        throw new Error("No authenticated user found");
      }

      // Use authenticated user ID if no userId provided, or validate that they match
      const actualUserId = userId || authUser.id;
      const actualEmail = email || authUser.email || "";

      // If userId is provided but doesn't match auth user, throw error for security
      if (
        userId &&
        userId !== authUser.id &&
        userId !== authUser.id.toString()
      ) {
        console.warn(
          "User ID mismatch - using authenticated user ID for security"
        );
        // For now, we'll use the authenticated user ID to prevent security issues
      }

      // Check if user exists using authenticated user ID
      const { data: existingUser, error: selectError } = await supabase
        .from("users")
        .select("id")
        .eq("id", authUser.id)
        .single();

      // If error is not "not found", throw it
      if (selectError && selectError.code !== "PGRST116") {
        throw selectError;
      }

      if (!existingUser) {
        // Create user if doesn't exist using authenticated user data
        const { data, error } = await supabase
          .from("users")
          .insert([
            {
              id: authUser.id,
              uid: authUser.id,
              email: actualEmail,
            },
          ])
          .select()
          .single();

        if (error) throw error;
        return data;
      }

      return existingUser;
    } catch (error) {
      console.error("Error ensuring user exists:", error);
      throw error;
    }
  },
};

// Database Service
export const dbService = {
  // Users
  async createUser(userData: any) {
    const { data, error } = await supabase.from("users").insert([userData]);

    if (error) throw error;
    return data;
  },

  async getUser(uid: string) {
    try {
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("uid", uid)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error("Error getting user:", error);
      throw error;
    }
  },

  async getUserByEmail(email: string) {
    try {
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("email", email)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error("Error getting user by email:", error);
      throw error;
    }
  },

  async getUserProfile(userId: string) {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", userId)
      .single();

    if (error) throw error;
    return data;
  },

  async updateUser(userId: string, updates: any) {
    const { data, error } = await supabase
      .from("users")
      .update(updates)
      .eq("uid", userId);

    if (error) throw error;
    return data;
  },

  async updateUserProfile(userId: string, updates: any) {
    const { data, error } = await supabase
      .from("users")
      .update(updates)
      .eq("id", userId);

    if (error) throw error;
    return data;
  },

  // Categories
  async getCategories() {
    const { data, error } = await supabase.from("categories").select("*");

    if (error) throw error;
    return data || [];
  },

  // Doctors
  async getDoctors() {
    const { data, error } = await supabase
      .from("doctors")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getDoctor(uid: string) {
    const { data, error } = await supabase
      .from("doctors")
      .select("*")
      .eq("uid", uid)
      .single();

    if (error) throw error;
    return data;
  },

  async getDoctorByEmail(email: string) {
    try {
      const { data, error } = await supabase
        .from("doctors")
        .select("*")
        .eq("email", email)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error("Error getting doctor by email:", error);
      throw error;
    }
  },

  async createDoctor(doctorData: any) {
    try {
      const { data, error } = await supabase
        .from("doctors")
        .insert([doctorData])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error("Error creating doctor:", error);
      throw error;
    }
  },

  async updateDoctor(uid: string, updates: any) {
    try {
      const { data, error } = await supabase
        .from("doctors")
        .update(updates)
        .eq("uid", uid);

      if (error) throw error;
      return data;
    } catch (error) {
      console.error("Error updating doctor:", error);
      throw error;
    }
  },

  async getDoctorsByCategory(category: string) {
    const { data, error } = await supabase
      .from("doctors")
      .select("*")
      .eq("category", category)
      .order("rate", { ascending: false });

    if (error) throw error;
    return data || [];
  },

  // News
  async getNews() {
    const { data, error } = await supabase
      .from("news")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  },

  // Messages
  async sendMessage(messageData: any) {
    try {
      console.log("supabaseService.sendMessage called with:", messageData);

      // Use provided user data directly instead of requiring authentication
      const formattedMessageData = {
        chat_id: messageData.chat_id,
        user_id: messageData.user_id, // Use provided user_id
        doctor_id: messageData.doctor_id || "",
        content: messageData.content,
        sender_type: messageData.sender_type || "user",
        send_by: messageData.send_by || messageData.user_id,
        chat_date: messageData.chat_date || new Date().toLocaleDateString(),
        chat_time: messageData.chat_time || new Date().toLocaleTimeString(),
        created_at: messageData.created_at || new Date().toISOString(),
      };

      console.log("Formatted message data:", formattedMessageData);

      const { data, error } = await supabase
        .from("chat_messages")
        .insert([formattedMessageData]);

      if (error) {
        console.error("Supabase insert error:", error);
        throw error;
      }

      console.log("Message inserted successfully:", data);

      // Update riwayat chat terakhir di table messages
      console.log("Updating last chat message...");
      await this.updateLastChatMessage(
        messageData.user_id,
        messageData.doctor_id,
        messageData.content,
        messageData.chat_id
      );
      console.log("Last chat message updated successfully");

      return data;
    } catch (error) {
      console.error("Error sending message:", error);
      throw error;
    }
  },

  async updateLastChatMessage(
    userId: string,
    doctorId: string,
    lastContent: string,
    chatId: string
  ) {
    try {
      // Cek apakah record sudah ada
      const { data: existingRecord, error: selectError } = await supabase
        .from("messages")
        .select("id")
        .eq("user_id", userId)
        .eq("doctor_id", doctorId)
        .single();

      if (selectError && selectError.code !== "PGRST116") {
        // PGRST116 = No rows found, yang berarti record belum ada
        throw selectError;
      }

      if (existingRecord) {
        // Update record yang sudah ada
        const { data, error } = await supabase
          .from("messages")
          .update({
            last_content_chat: lastContent,
            last_chat_date: new Date().toISOString(),
          })
          .eq("id", existingRecord.id);

        if (error) throw error;
        return data;
      } else {
        // Insert record baru
        const { data, error } = await supabase.from("messages").insert([
          {
            user_id: userId,
            doctor_id: doctorId,
            chat_id: chatId,
            last_content_chat: lastContent,
            last_chat_date: new Date().toISOString(),
          },
        ]);

        if (error) throw error;
        return data;
      }
    } catch (error) {
      console.error("Error updating last chat message:", error);
      throw error;
    }
  },
  async getMessages(chatId: string) {
    const { data, error } = await supabase
      .from("chat_messages")
      .select("*")
      .eq("chat_id", chatId)
      .order("created_at", { ascending: true });

    if (error) throw error;
    return data || [];
  },

  async getUserMessages(userId: string) {
    try {
      // Mengambil chat terakhir dari setiap konversasi yang unik
      const { data, error } = await supabase
        .from("messages")
        .select("*")
        .eq("user_id", userId)
        .order("last_chat_date", { ascending: false });

      if (error) throw error;

      // Group by doctor_id dan ambil yang terbaru, lalu ambil data dokter
      const latestChats = new Map();

      if (data) {
        for (const message of data) {
          const doctorId = message.doctor_id;
          if (
            !latestChats.has(doctorId) ||
            new Date(message.last_chat_date) >
              new Date(latestChats.get(doctorId).last_chat_date)
          ) {
            // Ambil data dokter
            let doctorData = null;
            try {
              doctorData = await this.getDoctor(doctorId);
            } catch (docError) {
              console.log("Error getting doctor data:", docError);
            }

            latestChats.set(doctorId, {
              ...message,
              // Map doctor data untuk kompatibilitas
              uid: doctorData?.uid || doctorId,
              fullName: doctorData?.fullname || "Dokter",
              photo: doctorData?.photo || null,
              profession: doctorData?.profession || "Dokter",
              lastContenChat: message.last_content_chat || "Belum ada pesan",
            });
          }
        }
      }

      return Array.from(latestChats.values());
    } catch (error) {
      console.error("Error getting user messages:", error);
      return [];
    }
  },

  async subscribeToMessages(chatId: string, callback: (payload: any) => void) {
    return supabase
      .channel("chat_messages")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "chat_messages",
          filter: `chat_id=eq.${chatId}`,
        },
        callback
      )
      .subscribe();
  },

  async subscribeToUserMessages(
    userId: string,
    callback: (payload: any) => void
  ) {
    return supabase
      .channel("user_messages")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "messages",
          filter: `user_id=eq.${userId}`,
        },
        callback
      )
      .subscribe();
  },

  // Chats
  async getChats(userId: string) {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("user_id", userId)
      .order("updated_at", { ascending: false });

    if (error) throw error;
    return data;
  },

  async createChat(userId: string, doctorId: string) {
    try {
      // Use provided userId directly instead of requiring authentication
      const chatId = `${userId}_${doctorId}`;
      const { data, error } = await supabase.from("messages").insert([
        {
          user_id: userId,
          doctor_id: doctorId,
          chat_id: chatId,
          last_content_chat: "",
          last_chat_date: new Date().toISOString(),
        },
      ]);

      if (error) throw error;
      return data;
    } catch (error) {
      console.error("Error creating chat:", error);
      throw error;
    }
  },

  // Storage
  async uploadImage(file: any, bucket: string, path: string) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(path, file);

    if (error) throw error;
    return data;
  },

  async getImageUrl(bucket: string, path: string) {
    const { data } = supabase.storage.from(bucket).getPublicUrl(path);

    return data.publicUrl;
  },

  // Payments
  async createPayment(paymentData: any) {
    try {
      // Use a direct insert without RLS restrictions for now
      // Note: In production, implement proper authentication
      const { data, error } = await supabase
        .from("payments")
        .insert([paymentData])
        .select()
        .single();

      if (error) {
        console.error("Supabase error:", error);
        throw error;
      }
      return data;
    } catch (error) {
      console.error("Error creating payment:", error);
      throw error;
    }
  },

  async updatePaymentStatus(
    orderId: string,
    status: string,
    midtransResponse?: any
  ) {
    try {
      const updateData: any = {
        status,
        updated_at: new Date().toISOString(),
      };

      if (midtransResponse) {
        updateData.midtrans_response = midtransResponse;
        updateData.transaction_id = midtransResponse.transaction_id;
        updateData.payment_type = midtransResponse.payment_type;
        updateData.transaction_time = midtransResponse.transaction_time;
      }

      const { data, error } = await supabase
        .from("payments")
        .update(updateData)
        .eq("order_id", orderId)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error("Error updating payment status:", error);
      throw error;
    }
  },

  async getPayment(orderId: string) {
    try {
      const { data, error } = await supabase
        .from("payments")
        .select("*")
        .eq("order_id", orderId)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error("Error getting payment:", error);
      throw error;
    }
  },

  async getUserPayments(userId: string) {
    try {
      const { data, error } = await supabase
        .from("payments")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error("Error getting user payments:", error);
      throw error;
    }
  },

  async checkPaymentAccess(userId: string, doctorId: string) {
    try {
      console.log(
        "Checking payment access for userId:",
        userId,
        "doctorId:",
        doctorId
      );

      const { data, error } = await supabase
        .from("payments")
        .select("*")
        .eq("user_id", userId)
        .eq("doctor_id", doctorId)
        .eq("status", "settlement")
        .order("created_at", { ascending: false })
        .limit(1);

      if (error) {
        console.error("Payment check error:", error);
        throw error;
      }

      console.log("Payment check result:", data);
      const hasPayment = data && data.length > 0 ? data[0] : null;

      // TEMPORARY: Allow free access for testing new doctors
      if (!hasPayment) {
        console.log("No payment found, but allowing free access for testing");
        return {
          id: "free-access",
          user_id: userId,
          doctor_id: doctorId,
          status: "settlement",
          amount: 0,
          created_at: new Date().toISOString(),
        };
      }

      return hasPayment;
    } catch (error) {
      console.error("Error checking payment access:", error);
      // Allow free access if there's an error checking payments
      console.log("Error in payment check, allowing free access for testing");
      return {
        id: "error-fallback",
        user_id: userId,
        doctor_id: doctorId,
        status: "settlement",
        amount: 0,
        created_at: new Date().toISOString(),
      };
    }
  },
};
