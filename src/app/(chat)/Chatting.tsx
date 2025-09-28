import { useFocusEffect, useLocalSearchParams } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { ChatItem, Header, InputChat } from "../../component";
import { dbService } from "../../Config/supabaseService";
import { colors, getData } from "../../util";
import { formatTanggalIndo, getCurrentDateTime } from "../../util/date/date";

interface User {
  uid?: string;
  photo?: any;
  [key: string]: any;
}
export default function Chatting() {
  const params = useLocalSearchParams();
  console.log("Chatting component received params:", params);

  type DoctorParams = {
    uid?: string;
    photo?: any;
    price?: string;
  };
  const { time, date, timestamp, tanggalIndo } = getCurrentDateTime();
  const { uid, photo, price } = params as DoctorParams;

  console.log("Extracted params:", { uid, photo, price });
  console.log("All params keys:", Object.keys(params));
  const [chatContent, setChatContent] = useState("");
  const [chatData, setChatData] = useState<any[]>([]);
  const [groupedChats, setGroupedChats] = useState<{ [date: string]: any[] }>(
    {}
  );
  const [user, setUser] = useState<User>({});
  const [hasAccess, setHasAccess] = useState(false);
  const [checkingAccess, setCheckingAccess] = useState(true);
  const scrollViewRef = useRef<ScrollView>(null);

  const getDataLocal = () => {
    getData("user").then((res) => {
      setUser(res);
    });
  };

  const checkPaymentAccess = async () => {
    try {
      setCheckingAccess(true);
      console.log(
        "Checking payment access for user:",
        user?.uid,
        "doctor:",
        uid
      );

      // Use the user data from local storage instead of requiring Supabase auth
      if (user?.uid && uid) {
        const payment = await dbService.checkPaymentAccess(user.uid, uid);
        console.log("Payment result:", payment);
        setHasAccess(!!payment);
        console.log("Has access set to:", !!payment);
      } else {
        console.log("Missing user.uid or uid:", {
          userUid: user?.uid,
          doctorUid: uid,
        });
        setHasAccess(false);
      }
    } catch (error) {
      console.error("Error checking payment access:", error);
      setHasAccess(false);
    } finally {
      setCheckingAccess(false);
    }
  };

  useEffect(() => {
    getDataLocal();
  }, []);

  useEffect(() => {
    if (user.uid && uid) {
      checkPaymentAccess();
    }
  }, [user.uid, uid]);

  // Refresh payment access when screen is focused
  useFocusEffect(
    useCallback(() => {
      if (user.uid && uid) {
        checkPaymentAccess();
      }
    }, [user.uid, uid])
  );

  useEffect(() => {
    if (!user.uid || !uid || !hasAccess) return;

    const chatId = `${user.uid}_${uid}`;

    // Load existing messages
    const loadMessages = async () => {
      try {
        const messages = await dbService.getMessages(chatId);
        const grouped = messages.reduce(
          (groups: { [date: string]: any[] }, message: any) => {
            const messageDate = new Date(message.created_at)
              .toISOString()
              .split("T")[0];
            if (!groups[messageDate]) {
              groups[messageDate] = [];
            }
            groups[messageDate].push({
              id: message.id,
              date: messageDate,
              sendBy: message.sender_id,
              chatContent: message.content,
              chatTime: new Date(message.created_at).toLocaleTimeString(),
              chatDate: message.created_at,
            });
            return groups;
          },
          {}
        );

        setChatData(messages);
        setGroupedChats(grouped);
      } catch (error) {
        console.error("Error loading messages:", error);
      }
    };

    loadMessages();

    // Subscribe to new messages
    let subscription: any;
    const setupSubscription = async () => {
      subscription = await dbService.subscribeToMessages(chatId, (payload) => {
        console.log("New message received:", payload.new);
        loadMessages(); // Reload messages when new one arrives
      });
    };

    setupSubscription();

    return () => {
      if (subscription) {
        subscription.unsubscribe();
      }
    };
  }, [user.uid, uid, hasAccess]);

  const chatSend = async () => {
    if (!chatContent.trim() || !user.uid || !uid || !hasAccess) {
      console.log("Chat send blocked:", {
        hasContent: !!chatContent.trim(),
        hasUserUid: !!user.uid,
        hasUid: !!uid,
        hasAccess: hasAccess,
      });
      return;
    }

    const chatId = `${user.uid}_${uid}`;
    console.log("Sending message with chatId:", chatId);

    try {
      // Ensure chat exists
      console.log("Creating/ensuring chat exists...");
      await dbService.createChat(user.uid, uid);

      // Send message
      const messageData = {
        chat_id: chatId,
        user_id: user.uid,
        doctor_id: uid,
        content: chatContent.trim(),
        sender_type: "user",
        send_by: user.uid,
        chat_date: date,
        chat_time: time,
        created_at: new Date().toISOString(),
      };

      console.log("Sending message data:", messageData);
      await dbService.sendMessage(messageData);
      console.log("Message sent successfully");
      setChatContent("");
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header type="dark-Profile" title="nama dokter " />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 40 : 0} // atur sesuai kebutuhan header
      >
        <View style={styles.content}>
          {checkingAccess ? (
            <View style={styles.loadingContainer}>
              <Text style={styles.loadingText}>Memeriksa akses...</Text>
            </View>
          ) : !hasAccess ? (
            <View style={styles.noAccessContainer}>
              <Text style={styles.noAccessTitle}>Akses Terbatas</Text>
              <Text style={styles.noAccessText}>
                Anda perlu melakukan pembayaran terlebih dahulu untuk memulai
                konsultasi dengan dokter ini.
              </Text>
              <Text style={styles.priceText}>
                Biaya:{" "}
                {price
                  ? `Rp ${parseInt(price).toLocaleString("id-ID")}`
                  : "Gratis"}
              </Text>
            </View>
          ) : (
            <>
              <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ paddingBottom: 16 }}
                showsVerticalScrollIndicator={false}
                ref={scrollViewRef}
                onContentSizeChange={() => {
                  scrollViewRef.current?.scrollToEnd({ animated: true });
                }}
              >
                {Object.entries(groupedChats).map(([date, chats]) => (
                  <View key={date}>
                    <Text
                      style={{
                        textAlign: "center",
                        color: "#888",
                        marginVertical: 8,
                      }}
                    >
                      {formatTanggalIndo(date)}
                    </Text>

                    {chats.map((itemChat: any) => {
                      const isMe = itemChat.sendBy === user.uid;
                      return (
                        <ChatItem
                          key={itemChat.id}
                          isMe={isMe}
                          text={itemChat.chatContent}
                          date={itemChat.chatTime}
                          photo={isMe ? null : user.photo}
                        />
                      );
                    })}
                  </View>
                ))}
              </ScrollView>
              <View style={{ justifyContent: "space-evenly" }}>
                <InputChat
                  value={chatContent}
                  onChangeText={(value) => setChatContent(value)}
                  onPress={chatSend}
                />
              </View>
            </>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "white", flex: 1 },
  content: { padding: 16, flex: 1 },
  text: { textAlign: "center", margin: 10, color: colors.text.secondary },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    fontSize: 16,
    color: colors.text.secondary,
  },
  noAccessContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  noAccessTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.text.primary,
    marginBottom: 10,
  },
  noAccessText: {
    fontSize: 16,
    color: colors.text.secondary,
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 24,
  },
  priceText: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.primary,
  },
});
