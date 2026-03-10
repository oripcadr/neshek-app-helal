import React, { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import startShift from "../../assets/images/start_m.png";
import avatar from "../../assets/images/u_4.png";
import { router } from "expo-router";
import backImg from "../../assets/images/arrow_l_w.png";
import barImg from "../../assets/images/bars-sort (2).png";
import bellImg from "../../assets/images/bell (3).png";
import calendarImg from "../../assets/images/calendar-day (12).png";
import buildingImg from "../../assets/images/Mask Group 84.png";
import dotImg from "../../assets/images/Ellipse 1225.png";
import direcImg from "../../assets/images/diamond-turn-right.png";
import alertImg from "../../assets/images/triangle-warning (9).png";
import plusImg from "../../assets/images/plus-small (10).png";
import markerImg from "../../assets/images/marker.png";
import clockImg from "../../assets/images/clock_1.png";
export default function HomePage() {
  const [startShiftPopup, setStartShiftPopup] = useState(false);

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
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
            router.push({
              pathname: "/components/MainScreenMenu",
              params: { from: "home" },
            });
          }}
        >
          {/* <Text style={{ color: "white" }}>חזרה לדשבורד</Text> */}
          <Image source={bellImg} />
          <Image source={barImg} />
        </Pressable>
      </View>
      <View style={{ marginTop: 20 }}>
        <Pressable
          onPress={() => {
            setStartShiftPopup(!startShiftPopup);
          }}
        >
          <Image
            style={{
              margin: "auto",
            }}
            source={startShift}
          />
        </Pressable>
      </View>
      <View style={styles.NextShiftCont}>
        <View
          style={{
            flexDirection: "row",
            gap: 10,
            marginRight: 20,
            marginTop: 10,
          }}
        >
          <Image source={calendarImg} />
          <Text style={{ color: "white" }}>המשמרת הבאה</Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            gap: 10,
            marginRight: 20,
            marginTop: 20,
          }}
        >
          <Image source={buildingImg} />
          <View>
            <Text style={{ color: "white", fontWeight: 900 }}>
              קניון עזריאלי
            </Text>
            <View
              style={{
                flexDirection: "row",
                gap: 10,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "white", opacity: 0.5 }}> יום שלישי</Text>
              <View
                style={{
                  flexDirection: "row",
                  gap: 10,
                  alignItems: "center",
                }}
              >
                <Image source={dotImg} />
                <Text style={{ color: "white", opacity: 0.5 }}>
                  15:00-23:00
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View>
          <Pressable
            style={{
              backgroundColor: "white",
              width: 130,
              borderRadius: 50,
              flexDirection: "row",
              gap: 10,
              justifyContent: "center",
              height: 30,
              alignItems: "center",
              margin: 20,
            }}
          >
            <Image source={direcImg} />
            <Text style={{ fontWeight: 800, fontSize: 13 }}>נווט לשם</Text>
          </Pressable>
        </View>
      </View>

      <View
        style={{
          width: "97%",
          height: 100,
          backgroundColor: "rgba(227, 45, 124, 0.13)",
          borderWidth: 1,
          borderRadius: 30,
          marginTop: 10,
          borderColor: "#E32D7C",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            gap: 10,
            marginRight: 20,
            marginTop: 10,
            alignItems: "center",
          }}
        >
          <Image source={alertImg} />
          <Text style={{ color: "#E32D7C" }}>התראה דחופה</Text>
        </View>
        <Text
          style={{
            color: "#E32D7C",
            fontWeight: "900",
            fontSize: 16,
            margin: 20,
          }}
        >
          {" "}
          ריענון מטווח פג בעוד 3 ימים
        </Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          gap: 10,
          marginRight: 10,
          marginTop: 50,
          alignItems: "center",
          backgroundColor: "#8F2CE3",
          width: 200,
          height: 50,
          borderRadius: 50,
          justifyContent: "center",
        }}
      >
        <Image source={plusImg} />
        <Text style={{ color: "white" }}> דיווח מהיר על אירוע</Text>
      </View>

      {startShiftPopup && (
        <View style={styles.startShiftPopup}>
          <Text
            style={{
              color: "white",
              margin: 40,
              fontSize: 20,
              fontWeight: 900,
              marginBottom: 10,
            }}
          >
            אישור כניסה למשמרת
          </Text>

          <View
            style={{
              borderColor: "green",
              borderWidth: 1,
              width: "90%",
              marginRight: 20,
              borderRadius: 15,
              height: 80,
              backgroundColor: "#131727",
            }}
          >
            <View style={{ flexDirection: "row", gap: 20, margin: 10 }}>
              <Image source={markerImg} />
              <Text style={{ color: "#2CE398" }}>מיקום מאומת</Text>
            </View>
            <Text
              style={{
                color: "white",
                marginRight: 30,
                fontWeight: 900,
                fontSize: 20,
              }}
            >
              אתר בנייה צפון
            </Text>
          </View>

          <View
            style={{
              width: "90%",
              marginRight: 20,
              marginTop: 20,
              borderRadius: 15,
              height: 80,
              backgroundColor: "#131727",
              flexDirection: "row",
            }}
          >
            <View>
              <View style={{ flexDirection: "row", gap: 10, margin: 10 }}>
                <Image source={clockImg} />
                <Text style={{ color: "white", opacity: 0.5, fontSize: 16 }}>
                  {" "}
                  שעה נוכחית
                </Text>
              </View>
              <Text
                style={{
                  color: "white",
                  marginRight: 30,
                  fontWeight: 900,
                  fontSize: 20,
                }}
              >
                14:58
              </Text>
            </View>
            <View
              style={{
                marginRight: 20,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  gap: 10,
                  margin: 10,
                }}
              >
                <Image source={calendarImg} style={{ width: 15, height: 15 }} />
                <Text style={{ color: "white", opacity: 0.5, fontSize: 16 }}>
                  תאריך
                </Text>
              </View>
              <Text
                style={{
                  color: "white",
                  marginRight: 30,
                  fontWeight: 900,
                  fontSize: 20,
                }}
              >
                19/1/2026
              </Text>
            </View>
          </View>
          <View style={{ marginTop: 25 }}>
            <Pressable>
              <View
                style={{
                  backgroundColor: "#8F2CE3",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  width: "80%",
                  height: 40,
                  borderRadius: 30,
                  marginTop: 10,
                  marginRight: 30,
                }}
              >
                <Text
                  style={{
                    color: "white",
                    fontWeight: "900",
                  }}
                >
                  אישור כניסה
                </Text>
              </View>
            </Pressable>
            <Pressable onPress={() => setStartShiftPopup(false)}>
              <View
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  width: "80%",
                  height: 40,
                  borderRadius: 30,
                  marginTop: 10,
                  marginRight: 30,
                  borderColor: "white",
                  borderWidth: 0.5,
                }}
              >
                <Text
                  style={{
                    color: "white",
                  }}
                >
                  ביטול{" "}
                </Text>
              </View>
            </Pressable>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#030712",
    paddingHorizontal: 16,
    direction: "rtl",
  },
  txt: { color: "white", writingDirection: "rtl", textAlign: "right" },

  NextShiftCont: {
    marginTop: 20,
    margin: 10,
    width: "95%",
    height: 160,
    backgroundColor: "#1C273E",
    borderRadius: 30,
  },

  startShiftPopup: {
    width: "106%",
    height: 500,
    backgroundColor: "#1C273E",
    position: "absolute",
    bottom: -80,
    right: "1%",
    borderRadius: 50,
  },
});
