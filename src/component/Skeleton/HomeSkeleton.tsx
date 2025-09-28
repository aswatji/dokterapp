import { colors, fonts } from "@/src/util";
import { ScrollView, StyleSheet, View } from "react-native";
import Gap from "../Atom/Gap";

// Skeleton component
export default function HomeSkeleton() {
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.page}>
      <View style={styles.content}>
        {/* Profile Skeleton */}
        <View
          style={[
            styles.wrapper,
            { flexDirection: "row", alignItems: "center" },
          ]}
        >
          <View style={styles.skeletonAvatar} />
          <View style={{ marginLeft: 16 }}>
            <View style={styles.skeletonTextShort} />
            <View style={styles.skeletonTextLong} />
          </View>
        </View>
        <Gap height={30} />
        {/* Welcome Skeleton */}
        <View style={styles.skeletonTextWide} />
        {/* Category Skeleton */}
        <View style={styles.wrapperScroll}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.category}>
              <Gap width={32} />
              {[1, 2, 3, 4].map((i) => (
                <View key={i} style={styles.skeletonCategory} />
              ))}
            </View>
          </ScrollView>
        </View>
        {/* Top Doctor Skeleton */}
        <View style={styles.wrapper}>
          <View style={styles.skeletonSectionLabel} />
          {[1, 2, 3].map((i) => (
            <View key={i} style={styles.skeletonDoctor} />
          ))}
          <View style={styles.skeletonSectionLabel} />
        </View>
        {/* News Skeleton */}
        {[1, 2].map((i) => (
          <View key={i} style={styles.skeletonNews} />
        ))}
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  // ...existing styles...
  skeletonAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#e0e0e0",
  },
  skeletonTextShort: {
    width: 80,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#e0e0e0",
    marginBottom: 8,
  },
  skeletonTextLong: {
    width: 120,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#e0e0e0",
  },
  skeletonTextWide: {
    width: 180,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#e0e0e0",
    alignSelf: "center",
    marginBottom: 16,
  },
  skeletonCategory: {
    width: 90,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e0e0e0",
    marginRight: 16,
  },
  skeletonSectionLabel: {
    width: 120,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#e0e0e0",
    marginTop: 30,
    marginBottom: 16,
  },
  skeletonDoctor: {
    width: "100%",
    height: 60,
    borderRadius: 12,
    backgroundColor: "#e0e0e0",
    marginBottom: 16,
  },
  skeletonNews: {
    width: "90%",
    height: 50,
    borderRadius: 10,
    backgroundColor: "#e0e0e0",
    alignSelf: "center",
    marginBottom: 16,
  },
  page: {
    backgroundColor: colors.text.primary,
    flex: 1,
  },
  wrapper: { paddingHorizontal: 16 },
  content: {
    backgroundColor: colors.white,
    flex: 1,
    paddingVertical: 30,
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
