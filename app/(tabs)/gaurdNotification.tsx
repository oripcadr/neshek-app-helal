import React from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import arrow_r_white from "../../assets/images/arrow_r_w.png";
import red_dot from "../../assets/images/Ellipse 1229.png";
import marker2 from "../../assets/images/marker2.png";
import y_dot from "../../assets/images/y_dot.png";
export default function GaurdNotification() {
  const activeTab = "הכל";

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Image source={arrow_r_white} />
          <Text style={styles.backText}>חזרה לדשבורד</Text>
        </View>

        <View style={styles.tabsWrapper}>
          <Pressable style={styles.tab}>
            <Text
              style={[styles.tabText, activeTab === "הכל" && styles.activeText]}
            >
              הכל
            </Text>
            {activeTab === "הכל" && <View style={styles.activeLine} />}
          </Pressable>

          <Pressable style={styles.tab}>
            <Text
              style={[
                styles.tabText,
                activeTab === "דחוף" && styles.activeText,
              ]}
            >
              דחוף
            </Text>
            {activeTab === "דחוף" && <View style={styles.activeLine} />}
          </Pressable>

          <Pressable style={styles.tab}>
            <Text
              style={[
                styles.tabText,
                activeTab === "בקשות" && styles.activeText,
              ]}
            >
              בקשות
            </Text>
            {activeTab === "בקשות" && <View style={styles.activeLine} />}
          </Pressable>
        </View>

        <View
          style={{
            backgroundColor: "#283654",
            padding: 16,
            borderRadius: 15,
            marginTop: 20,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 5 }}
            >
              <Image source={y_dot} style={{ width: 7, height: 7 }} />
              <Text style={{ color: "white", fontSize: 12 }}>בקשות</Text>
            </View>
            <View>
              <Text style={{ color: "white", fontSize: 10 }}>X</Text>
            </View>
          </View>
          <View>
            <Text
              style={{
                color: "white",
                fontSize: 15,
                fontWeight: "900",
                marginTop: 10,
                maxWidth: "60%",
              }}
            >
              דרושים למשמרת - איוש מיידי
            </Text>
            <Text style={{ color: "white", fontSize: 12, marginTop: 5 }}>
              יום חמישי הקרוב | 22:00 - 06:00
            </Text>
            <View>
              <Pressable style={styles.btnReq}>
                <Image
                  source={marker2}
                  style={styles.btnReqIcon}
                  resizeMode="contain"
                />
                <Text style={styles.btnReqText}>מתחם לוגיסטי - שער צפון</Text>
              </Pressable>
            </View>
            <View style={{ marginTop: 10, flexDirection: "row", gap: 10 }}>
              <Pressable style={styles.btnAccept}>
                <Text style={styles.acceptBtnText}>אשר</Text>
              </Pressable>
              <Pressable style={styles.btnReject}>
                <Text style={styles.rejectBtnText}>דחה</Text>
              </Pressable>
            </View>
          </View>
        </View>
        <View
          style={{
            backgroundColor: "#283654",
            padding: 16,
            borderRadius: 15,
            marginTop: 20,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 5 }}
            >
              <Image source={red_dot} style={{ width: 7, height: 7 }} />
              <Text style={{ color: "white", fontSize: 12 }}>דחוף</Text>
            </View>
            <View>
              <Text style={{ color: "white", fontSize: 10 }}>X</Text>
            </View>
          </View>
          <View>
            <Text
              style={{
                color: "white",
                fontSize: 15,
                fontWeight: "900",
                marginTop: 10,
                maxWidth: "60%",
              }}
            >
              פג תוקף רישיון נשק
            </Text>
            <Text style={{ color: "white", fontSize: 12, marginTop: 5 }}>
              נותרו 3 ימים בלבד לביצוע הריענון. אי ביצוע בזמן יגרור השעיה מנשיאת
              נשק.
            </Text>
          </View>
        </View>
        <View
          style={{
            backgroundColor: "#283654",
            padding: 16,
            borderRadius: 15,
            marginTop: 20,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 5 }}
            >
              <Image source={y_dot} style={{ width: 7, height: 7 }} />
              <Text style={{ color: "white", fontSize: 12 }}>בקשות</Text>
            </View>
            <View>
              <Text style={{ color: "white", fontSize: 10 }}>X</Text>
            </View>
          </View>
          <View>
            <Text
              style={{
                color: "white",
                fontSize: 15,
                fontWeight: "900",
                marginTop: 10,
                maxWidth: "60%",
              }}
            >
              בקשת החלפת משמרת
            </Text>
            <Text style={{ color: "white", fontSize: 12, marginTop: 5 }}>
              רונן מבקש להחליף איתך משמרת בוקר ב-12/11.
            </Text>
            <View style={{ marginTop: 10, flexDirection: "row", gap: 10 }}>
              <Pressable style={styles.btnAccept2}>
                <Text style={styles.acceptBtnText}>אשר</Text>
              </Pressable>
              <Pressable style={styles.btnReject}>
                <Text style={styles.rejectBtnText}>דחה</Text>
              </Pressable>
            </View>
          </View>
        </View>
        <View
          style={{
            backgroundColor: "#283654",
            padding: 16,
            borderRadius: 15,
            marginTop: 20,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 5 }}
            ></View>
            <View>
              <Text style={{ color: "white", fontSize: 10 }}>X</Text>
            </View>
          </View>
          <View>
            <Text
              style={{
                color: "white",
                fontSize: 15,
                fontWeight: "900",
                marginTop: -15,
                maxWidth: "60%",
              }}
            >
              תלוש משכורת חודשי מוכן
            </Text>
            <View style={{ marginTop: 10, flexDirection: "row", gap: 10 }}>
              <Pressable style={styles.btnAccept2}>
                <Text style={styles.acceptBtnText}>צפייה</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1C273E",
    paddingHorizontal: 16,
    direction: "rtl",
  },
  acceptBtnText: {
    color: "white",
    fontSize: 12,
    textAlign: "center",
    fontWeight: "800",
  },
  btnAccept: {
    backgroundColor: "#8F2CE3",
    width: 90,
    borderRadius: 30,
    padding: 5,
    paddingVertical: 9,
  },
  btnAccept2: {
    width: 90,
    borderRadius: 30,
    padding: 5,
    backgroundColor: "#111C31",
    paddingVertical: 9,
  },
  btnReject: {
    width: 90,
    borderRadius: 30,
    padding: 5,
    borderColor: "white",
    borderWidth: 1,
    paddingVertical: 9,
  },
  rejectBtnText: {
    color: "white",
    fontSize: 12,
    textAlign: "center",
  },
  btnReq: {
    marginTop: 10,
    backgroundColor: "#1C273E",
    width: 165,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  btnReqText: {
    color: "white",
    fontSize: 12,
    textAlign: "center",
  },

  btnReqIcon: {
    width: 14,
    height: 14,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    gap: 20,
  },

  backText: {
    color: "white",
    fontWeight: "800",
  },

  tabsWrapper: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    marginTop: 20,
    borderBottomWidth: 3,
    borderBottomColor: "#283654",
  },

  tab: {
    alignItems: "center",
    paddingBottom: 10,
    minWidth: 70,
    position: "relative",
  },

  tabText: {
    color: "white",
    fontWeight: "800",
  },

  activeText: {
    color: "#8F2CE3",
  },

  activeLine: {
    position: "absolute",
    bottom: -3,
    width: "100%",
    height: 3,
    backgroundColor: "#8F2CE3",
    borderRadius: 2,
  },
});
