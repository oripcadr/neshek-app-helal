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
import logoGG from "../../assets/images/logoGG.png";
import logoAP from "../../assets/images/logoAP.png";
export default function HomeScreen() {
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

          <View style={styles.btnsCont}>
            <Pressable style={styles.btn} onPress={() => {}}>
              <View style={styles.row}>
                <Image source={logoGG} />
                <Text style={styles.btnText}>Google</Text>
              </View>
            </Pressable>
            <Pressable style={styles.btn} onPress={() => {}}>
              <View style={styles.row}>
                <Image source={logoAP} />
                <Text style={styles.btnText}>Apple</Text>
              </View>
            </Pressable>
          </View>

          <View style={styles.dividerRow}>
            <View style={styles.line} />
            <Text style={styles.orText}>או</Text>
            <View style={styles.line} />
          </View>

          <View style={{ width: "100%", alignItems: "flex-end" }}>
            <Text style={styles.mailTxt}> אימייל</Text>
          </View>

          <TextInput
            style={styles.mailInp}
            placeholder="ori@gmail.com"
            placeholderTextColor="#948FAA"
          />

          <Pressable
            style={styles.continueBtn}
            onPress={() => {
              router.push("/components/login2");
            }}
          >
            <Text style={{ color: "white", fontWeight: "900" }}>המשך</Text>
          </Pressable>

          <View
            style={{
              flexDirection: "row",
              gap: 20,
              marginRight: -80,
              marginTop: 10,
            }}
          >
            <Text style={{ color: "#E32D7C" }}>הרשם</Text>
            <Text style={{ color: "#948FAA" }}> אין לך חשבון ?</Text>
          </View>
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
    marginTop: 20,
    textAlign: "center",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
  },
  mailTxt: {
    color: "white",
    marginRight: 50,
    fontWeight: "900",
  },
  mailInp: {
    backgroundColor: "#111C31",
    color: "#FFFFFF",
    width: 250,
    borderRadius: 30,
    marginTop: 10,
    textAlign: "right",
    paddingHorizontal: 16,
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
