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
} from "react-native";
import { router } from "expo-router";

import logo from "../../assets/images/logo.png";
import penImg from "../../assets/images/pinkPen.png";

export default function Login2Screen() {
  return (
    <ImageBackground
      source={require("../../assets/images/loginBg.png")}
      style={styles.bg}
      resizeMode="cover"
    >
      <View style={styles.contentWrapper}>
        <View style={styles.content}>
          <Image source={logo} style={styles.LogoImg} />
          <Text style={styles.txt}>ביטחון ושליטה</Text>
          <Text style={styles.txt2}> התחברות </Text>
          <View
            style={{
              flexDirection: "row",
              alignContent: "center",
              justifyContent: "center",
              alignItems: "center",
              gap: 10,
              marginBottom: 25,
            }}
          >
            <Text style={{ color: "white", marginTop: 10 }}>
              Ravid@gmail.com
            </Text>
            <Image source={penImg} style={{ marginTop: 10 }} />
          </View>

          <View style={{ flexDirection: "row", gap: 10 }}>
            <TextInput style={styles.codeInp} />
            <TextInput style={styles.codeInp} />
            <TextInput style={styles.codeInp} />
            <TextInput style={styles.codeInp} />
            <TextInput style={styles.codeInp} />
          </View>

          <View
            style={{
              flexDirection: "row",
              gap: 20,
              marginRight: -80,
              marginTop: 10,
            }}
          >
            <Text style={{ color: "#E32D7C" }}>שלח זוה</Text>
            <Text style={{ color: "#948FAA", marginRight: 60 }}>
              {" "}
              לא קיבלת קוד ?
            </Text>
          </View>

          <Pressable
            style={styles.continueBtn}
            onPress={() => {
              router.push("/components/MainScreenMenu");
            }}
          >
            <Text style={{ color: "white", fontWeight: "900" }}>המשך</Text>
          </Pressable>

          <Text style={{ color: "#948FAA", marginTop: 10 }}>
            שימוש בשיטת הזדהות אחרת
          </Text>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  continueBtn: {
    backgroundColor: "#E32D7C",
    width: 250,
    borderRadius: 30,
    height: 35,
    marginTop: 40,
    textAlign: "center",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    opacity: 0.5,
  },
  mailTxt: {
    color: "white",
    marginRight: 50,
    fontWeight: "900",
  },
  codeInp: {
    color: "#FFFFFF",
    width: 48,
    height: 45,
    borderRadius: 120,
    marginTop: 10,
    textAlign: "right",
    paddingHorizontal: 16,
    borderColor: "white",
    borderWidth: 1,
  },
  bg: { flex: 1 },
  contentWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    backgroundColor: "#283654",
    width: "80%",
    height: 500,
    alignItems: "center",
    borderRadius: 45,
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "80%",
    gap: 12,
    marginVertical: 16,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.7)",
  },
  orText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",

    paddingHorizontal: 4,
  },
  LogoImg: { marginTop: 30, marginBottom: 10 },
  txt: { color: "white", fontSize: 15 },
  txt2: {
    marginTop: 30,
    color: "white",
    fontSize: 15,
    fontWeight: "600",
  },
  btn: {
    backgroundColor: "#46557E",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 30,
    width: 120,
    alignItems: "center",
  },
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  btnText: { color: "white", fontSize: 16, fontWeight: "600" },
  btnsCont: {
    display: "flex",
    gap: 10,
    flexDirection: "row",
    marginTop: 15,
  },
});
