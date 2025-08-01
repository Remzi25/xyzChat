import {
  View,
  Text,
  ImageBackground,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../../firebaseConfig";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigation = useNavigation();

  const handleSignIn = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigation.navigate("UserList");
    } catch (error) {
      Alert.alert("Kullanıcı bilgileri hatalı");
    }
  };

  return (
    <ImageBackground
      source={require("../../../assets/chat-bg.png")}
      resizeMode="cover"
      className="flex-1 justify-center items-center"
    >
      <SafeAreaView className="flex-1 justify-center items-center">
        <View className="gap-10 justify-center items-center">
          <TextInput
            className="bg-white w-[250px] rounded-full"
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
          <TextInput
            className="bg-white w-[250px] rounded-full"
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={handleSignIn}>
            <Text className="text-white text-[40px] font-extrabold">
              SİGN İN
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

export default SignIn;
