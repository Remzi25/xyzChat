import {
  View,
  Text,
  Image,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

const Welcome = () => {
    const navigation = useNavigation();
  return (
    <ImageBackground
      source={require("../../../assets/chat-bg.png")}
      resizeMode="cover"
      className="flex-1 justify-center items-center"
    >
      <SafeAreaView>
        <TouchableOpacity onPress={() => navigation.navigate("SignIn")}>
          <Text className="text-white font-bold text-[50px]">WELCOME</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </ImageBackground>
  );
};

export default Welcome;
