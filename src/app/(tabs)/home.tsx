import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import {
  DoctorCategory,
  Gap,
  HomeProfile,
  Loading,
  NewsItemComponent,
  RatedDoctor,
} from "../../component";
import { showError } from "../../component/Molekul/Message/Message";
import { dbService } from "../../Config/supabaseService";
import { useLoading } from "../../Redux/counter";
import { colors, storeData } from "../../util";
import { useNotification } from "../context/NotificationContext";

export default function Home() {
  const { expoPushToken } = useNotification();
  const route = useRouter();
  const { loading, setLoading } = useLoading();
  type NewsItem = { time: string; title: string; [key: string]: any };
  const [news, setNews] = useState<NewsItem[]>([]);
  type categoryDokter = { category: string; [key: string]: any };
  const [category, setCategory] = useState<categoryDokter[]>([]);
  type Dokter = {
    fullName: string;
    KategoriDokter: string;
    photo: string;
    [key: string]: any;
  };
  const [dokters, setDokters] = useState<Dokter[]>([]);

  useEffect(() => {
    setLoading(true);
    console.log(expoPushToken);
    Promise.all([getNews(), getCategoryDokter(), getTopRatedDokter()])
      .then(() => {
        setLoading(false); // Loading hilang hanya setelah SEMUA data siap
      })
      .catch(() => {
        setLoading(false); // Tetap hilang walau ada error
      });
  }, []);

  const getNews = async () => {
    try {
      const news = await dbService.getNews();
      if (news) {
        const formattedNews = news.map((item: any) => ({
          time: item.time || "Today",
          title: item.title,
          ...item,
        }));
        setNews(formattedNews);
        storeData("news", formattedNews);
      }
    } catch (err: any) {
      console.log("Error fetching news:", err);
      // Fallback to dummy data if Supabase fails
      const dummyNews = [
        { time: "Today", title: "Latest Medical News" },
        { time: "Yesterday", title: "Health Tips" },
      ];
      setNews(dummyNews);
      storeData("news", dummyNews);
    }
  };

  const getCategoryDokter = async () => {
    try {
      const categories = await dbService.getCategories();
      if (categories) {
        const formattedCategories = categories.map((item: any) => ({
          category: item.category,
          ...item,
        }));
        setCategory(formattedCategories);
        storeData("category_doc", formattedCategories);
      }
    } catch (err: any) {
      console.log("Error fetching categories:", err);
      // Fallback to dummy data if Supabase fails
      const dummyCategories = [
        { category: "Umum" },
        { category: "Anak" },
        { category: "Mata" },
      ];
      setCategory(dummyCategories);
      storeData("category_doc", dummyCategories);
    }
  };

  const getTopRatedDokter = async () => {
    try {
      const doctors = await dbService.getDoctors();
      if (doctors) {
        const data: Dokter[] = doctors.map((doctor: any) => ({
          fullName: doctor.fullname,
          KategoriDokter: doctor.category,
          photo: doctor.photo,
          ...doctor,
        }));
        setDokters(data);
      }
    } catch (err: any) {
      showError(err.message);
    }
  };
  if (loading) {
    return <Loading />;
  }
  return (
    <>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.page}>
        <View style={styles.content}>
          <View style={styles.wrapper}>
            <HomeProfile />
            <Gap height={30} />
            <Text style={styles.welcome}>
              Mau Konsultasi dengan Siapa Hari Ini
            </Text>
          </View>
          <View style={styles.wrapperScroll}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.category}>
                <Gap width={32} />

                {category.map((item) => {
                  return (
                    <DoctorCategory
                      key={item.id}
                      category={item.category}
                      onPress={() =>
                        route.push({
                          pathname: "/ChooseDoctor",
                          params: { ...item },
                        })
                      }
                    />
                  );
                })}
              </View>
            </ScrollView>
          </View>
          <View style={styles.wrapper}>
            <Text style={styles.sectionLabel}> Top Rating Doctor</Text>
            {dokters
              .sort((a, b) => (b.Rate || 0) - (a.Rate || 0))
              .slice(0, 3)
              .map((dokter) => {
                return (
                  <RatedDoctor
                    key={dokter.uid}
                    name={dokter.fullName}
                    desc={dokter.KategoriDokter}
                    IconDoctor={{ uri: dokter.photo }}
                    onPress={() =>
                      route.push({
                        pathname: "/Page/dokter/ProfileDoctor",
                        params: { ...dokter },
                      })
                    }
                  />
                );
              })}

            <Text style={styles.sectionLabel}> Good News </Text>
          </View>
          {news.map((item) => {
            return (
              <NewsItemComponent
                key={item.id}
                time={item.time}
                title={item.title}
              />
            );
          })}
        </View>
      </ScrollView>

      {loading && <Loading />}
    </>
  );
}

const styles = StyleSheet.create({
  page: {
    backgroundColor: colors.text.primary,
    flex: 1,
  },
  wrapper: { paddingHorizontal: 16 },
  content: {
    backgroundColor: colors.white,
    flex: 1,
    paddingVertical: 40,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  welcome: {
    fontSize: 20,
    fontFamily: "n6",
    marginTop: 4,
    marginBottom: 16,
    color: colors.text.primary,
    maxWidth: 209,
  },
  category: {
    flexDirection: "row",
  },
  wrapperScroll: {
    marginHorizontal: -16,
  },
  sectionLabel: {
    fontSize: 16,
    fontFamily: "n6",
    marginTop: 30,
    marginBottom: 16,
  },
});
