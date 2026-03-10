import React from "react";
import {
  Button,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import avatar from "../../assets/images/u_4.png";
import backImg from "../../assets/images/arrow_l_w.png";
import aa from "../../assets/images/search (1).png";
import house from "../../assets/images/house-blank (3).png";
import road from "../../assets/images/user-roadmap.png";
import calendar from "../../assets/images/calendar-day (12).png";

import file_user from "../../assets/images/file-user.png";

import tshirt from "../../assets/images/tshirt_w.png";

import settings from "../../assets/images/settings (5).png";
import { useLocalSearchParams } from "expo-router";
export default function Login2Screen() {
  const { from } = useLocalSearchParams();
  return (
    <ScrollView style={styles.container}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          margin: 10,
        }}
      >
        <View style={{ flexDirection: "row", gap: 10, margin: 15 }}>
          <Image source={avatar} />
          <View>
            <Text style={{ color: "white", fontWeight: "900" }}>
              ישראל ישראל
            </Text>
            <Text style={{ color: "#948FAA" }}>לא במשמרת</Text>
          </View>
        </View>
        <Pressable
          style={{ flexDirection: "row", gap: 10, alignItems: "center" }}
          onPress={() => {
            router.push(from);
          }}
        >
          <Text style={{ color: "white" }}>חזרה לדשבורד</Text>
          <Image source={backImg} />
        </Pressable>
      </View>
      <View style={styles.searchWrap}>
        <TextInput
          style={styles.searchInp}
          placeholder="חיפוש באפליקציה"
          placeholderTextColor="white"
          textAlign="right"
        />

        <Pressable style={styles.searchBtn} onPress={() => {}}>
          <Image source={aa} style={styles.searchIcon} />
        </Pressable>
      </View>
      <View style={styles.itemCont}>
        <View style={{ flexDirection: "row", gap: 10, margin: 15 }}>
          <Image source={house} />
          <View>
            <Text style={{ color: "white", fontWeight: "900" }}>דף הבית</Text>
            <Text style={{ color: "#948FAA" }}>
              {" "}
              תחילת משמרת, התראות חשובות
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.itemCont2}>
        <View style={{ flexDirection: "row", gap: 10, margin: 15 }}>
          <Image source={road} />
          <View>
            <Text style={{ color: "white", fontWeight: "900" }}>סיורים</Text>
            <Text style={{ color: "#948FAA" }}>
              {" "}
              ביצוע סיורים, היסטוריית סיורים
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.itemCont2}>
        <View style={{ flexDirection: "row", gap: 10, margin: 15 }}>
          <Image source={calendar} />
          <View>
            <Text style={{ color: "white", fontWeight: "900" }}> לו״ז</Text>
            <Text style={{ color: "#948FAA" }}>
              {" "}
              סידור עבודה, שליחת אילוצים, בקשות{" "}
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.itemCont2}>
        <View style={{ flexDirection: "row", gap: 10, margin: 15 }}>
          <Image source={file_user} />
          <View>
            <Text style={{ color: "white", fontWeight: "900" }}> מסמכים</Text>
            <Text style={{ color: "#948FAA" }}>
              {" "}
              ניהול, העלאה ומחיקת מסמכים{" "}
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.itemCont2}>
        <View style={{ flexDirection: "row", gap: 10, margin: 15 }}>
          <Image source={tshirt} />
          <View>
            <Text style={{ color: "white", fontWeight: "900" }}> ציוד</Text>
            <Text style={{ color: "#948FAA" }}>
              {" "}
              ניהול ציוד אישי, הזמנה והחלפה{" "}
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.itemCont2}>
        <View style={{ flexDirection: "row", gap: 10, margin: 15 }}>
          <Image source={settings} />
          <View>
            <Text style={{ color: "white", fontWeight: "900" }}> הגדרות</Text>
            <Text style={{ color: "#948FAA" }}>
              {" "}
              ניהול הגדרות אפליקציה והתראות{" "}
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1C273E",
    flex: 1,
    direction: "rtl",
  },
  itemCont: {
    backgroundColor: "#283654",
    borderRadius: 30,
    margin: 20,
    marginTop: 20,
    marginBottom: 5,
  },
  itemCont2: {
    backgroundColor: "#283654",
    borderRadius: 30,
    margin: 20,
    marginVertical: 5,
  },

  searchWrap: {
    width: "90%",
    alignSelf: "center",
    position: "relative",
    marginTop: 10,
  },
  searchInp: {
    color: "#FFFFFF",
    height: 44,
    borderRadius: 30,
    paddingRight: 44,
    paddingLeft: 16,
    borderWidth: 1,
    borderColor: "#283654",
  },
  searchBtn: {
    position: "absolute",
    left: 10,
    top: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    width: 32,
  },
  searchIcon: {
    width: 18,
    height: 18,
  },
});
