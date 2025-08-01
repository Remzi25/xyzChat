import React, { useEffect, useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  FlatList,
  KeyboardAvoidingView,
} from "react-native";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../../../firebaseConfig";
import { useRoute } from "@react-navigation/native";

const ChatScreen = () => {
  const route = useRoute();
  const { currentUserId, selectedUserId } = route.params as {
    currentUserId: string;
    selectedUserId: string;
  };

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const chatId =
    currentUserId < selectedUserId
      ? `${currentUserId}_${selectedUserId}`
      : `${selectedUserId}_${currentUserId}`;

  const sendMessage = async () => {
    if (text.trim() === "") return;

    await addDoc(collection(db, "chats", chatId, "messages"), {
      text,
      senderId: currentUserId,
      receiverId: selectedUserId,
      createdAt: serverTimestamp(),
    });

    setText("");
  };

  useEffect(() => {
    const q = query(
      collection(db, "chats", chatId, "messages"),
      orderBy("createdAt", "asc")
    );

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const msgs: any = [];
      querySnapshot.forEach((doc) => {
        msgs.push({ id: doc.id, ...doc.data() });
      });
      setMessages(msgs);
    });

    return () => unsubscribe();
  }, []);

  return (
    <KeyboardAvoidingView className="flex-1 bg-white">
      <FlatList
        data={messages}
        renderItem={({ item }) => (
          <View
            className={`p-2 m-1 rounded-lg max-w-[80%] ${item.senderId === currentUserId ? "self-end bg-blue-500" : "self-start bg-gray-300"}`}
          >
            <Text
              className={`${item.senderId === currentUserId ? "text-white" : "text-black"}`}
            >
              {item.text}
            </Text>
          </View>
        )}
        keyExtractor={(item) => item.id}
      />

      <View className="flex-row p-2 border-t border-gray-300">
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Mesaj yaz..."
          className="flex-1 border border-gray-400 rounded-lg px-4 py-2 mr-2"
        />
        <TouchableOpacity
          onPress={sendMessage}
          className="bg-blue-500 rounded-lg px-4 py-2"
        >
          <Text className="text-white font-bold">Gönder</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default ChatScreen;
