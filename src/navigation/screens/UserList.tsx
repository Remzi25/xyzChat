import {
  View,
  Text,
  ImageBackground,
  FlatList,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../../firebaseConfig";
import { useEffect, useState } from "react";
import { Navigation } from "..";
import { useNavigation } from "@react-navigation/native";
const UserList = () => {
  const [users, setUsers] = useState([]);
  const navigation = useNavigation();
  type User = {
    uid: string;
    name: string;
    email: string;
  };

  useEffect(() => {
    const fetchUsers = async () => {
      const snapshot = await getDocs(collection(db, "users"));
      const userList = snapshot.docs.map((doc) => doc.data());
      setUsers(userList);
    };

    fetchUsers();
  }, []);
  return (
    <ImageBackground
      source={require("../../../assets/chat-bg.png")}
      resizeMode="cover"
      className="flex-1 justify-center items-center"
    >
      <SafeAreaView className="flex-1 justify-center items-center">
        <Text className="text-white text-[40px] mb-[200px] mt-10 font-extrabold">
          UserList
        </Text>
        <FlatList
          data={users}
          keyExtractor={(item) => item.uid}
          renderItem={({ item }) => (
            <View className="mb-3 p-3 border border-white rounded-full gap-5">
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate("Chat", {
                    currentUserId: currentUser.uid, // login olmuş kullanıcı
                    selectedUserId: item.uid, // listedeki tıklanan kullanıcı
                  })
                }
                className="gap-3"
              >
                <Text className="font-semibold text-white">
                  Name: {item.name}
                </Text>
                <Text className="text-white">Email: {item.email}</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </SafeAreaView>
    </ImageBackground>
  );
};
export default UserList;
