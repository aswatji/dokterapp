import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Gap, List, Loading } from "../../component";
import { dbService } from "../../Config/supabaseService";
import { useLoading } from "../../Redux/counter";
import { colors, getData } from "../../util";

interface User {
  uid?: string;
  photo?: any;
  [key: string]: any;
}
export default function Message() {
  const [user, setUser] = useState<User>({});
  const route = useRouter();
  const [history, setHistory] = useState<any[]>([]);
  const { loading, setLoading } = useLoading();
  const [refreshing, setRefreshing] = useState(false);

  const getDataLocal = () => {
    getData("user").then((res) => {
      setUser(res);
      console.log("data res dari data lokal : ", res);
    });
  };

  const fetchMessages = async () => {
    if (user.uid) {
      try {
        console.log("Fetching messages for user:", user.uid);
        const messages = await dbService.getUserMessages(user.uid);
        console.log("Received messages:", messages);
        setHistory(messages || []);
        setLoading(false);
        setRefreshing(false);
      } catch (error) {
        console.error("Error fetching messages:", error);
        setLoading(false);
        setRefreshing(false);
      }
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchMessages();
  }, [user.uid]);

  useEffect(() => {
    setLoading(true);
    getDataLocal();
  }, []);

  useEffect(() => {
    fetchMessages();
  }, [user.uid]);

  // Refresh data when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      fetchMessages();
    }, [user.uid])
  );

  useEffect(() => {
    if (user.uid) {
      // Setup real-time subscription
      let subscription: any = null;

      try {
        subscription = dbService.subscribeToUserMessages(
          user.uid!,
          (payload) => {
            console.log("Real-time message update:", payload);
            fetchMessages(); // Refresh messages on changes
          }
        );
      } catch (error) {
        console.error("Error setting up subscription:", error);
      }

      return () => {
        if (subscription && subscription.unsubscribe) {
          subscription.unsubscribe();
        }
      };
    }
  }, [user.uid]);

  return (
    <>
      <View style={styles.Background}>
        <View style={styles.Background2}>
          <Text style={styles.text}>Message</Text>
          <Gap height={12} />
          <ScrollView
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            showsVerticalScrollIndicator={false}
          >
            {history.length > 0 ? (
              history.map((key) => {
                const DoctorParams = {
                  id: key.uid,
                  ...key,
                };
                console.log("data params:", DoctorParams);
                return (
                  <List
                    key={key.id || `${key.user_id}_${key.doctor_id}`}
                    picture={{ uri: key.photo }}
                    nama={key.fullName}
                    desc={key.lastContenChat || "Belum ada pesan"}
                    type={""}
                    onPress={() =>
                      route.push({
                        pathname: "/(chat)/Chatting",
                        params: { ...DoctorParams },
                      })
                    }
                    icon={""}
                  />
                );
              })
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>Belum ada riwayat chat</Text>
              </View>
            )}
          </ScrollView>
        </View>
      </View>
      {loading && <Loading />}
    </>
  );
}

const styles = StyleSheet.create({
  Background: { backgroundColor: colors.secondary, flex: 1 },
  Background2: {
    backgroundColor: colors.white,
    flex: 1,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  text: {
    fontSize: 20,
    fontFamily: "n6",
    marginTop: 30,
    paddingHorizontal: 16,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 50,
  },
  emptyText: {
    fontSize: 16,
    color: colors.secondary,
    textAlign: "center",
  },
});
