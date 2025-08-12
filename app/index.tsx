import { Ionicons } from "@expo/vector-icons";
import Checkbox from "expo-checkbox";
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ToDoType = {
  id: number;
  title: string;
  isDone: boolean;
};

export default function Index() {
  const todoData = [
    {
      id: 1,
      title: "Todo 1",
      isDone: false,
    },
    {
      id: 2,
      title: "Todo 2",
      isDone: false,
    },
    {
      id: 3,
      title: "Todo 3",
      isDone: false,
    },
    {
      id: 4,
      title: "Todo 4",
      isDone: true,
    },
    {
      id: 5,
      title: "Todo 5",
      isDone: false,
    },
    {
      id: 6,
      title: "Todo 6",
      isDone: false,
    },
  ];

  return (
    <SafeAreaView className="flex-1 pl-5 ">
      <View className="flex-row items-center justify-between mb-5">
        <TouchableOpacity
          onPress={() => {
            alert("Clicked..!");
          }}
        >
          <Ionicons name="menu" size={24} color="#333" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => {}}>
          <Image
            source={{ uri: "https://xsgames.co/randomusers/avatar.php?g=male" }}
            className="w-10 h-10 rounded-full mr-5"
          />
        </TouchableOpacity>
      </View>
      <View className="bg-white rounded-xl px-5 py-2 mb-5 flex-row items-center gap-2 mr-5 flex-row">
        <Ionicons name="search" size={20} />
        <TextInput
          placeholder="Search"
          className="flex-1 font-semibold text-black"
          clearButtonMode="always"
        />
      </View>

      <FlatList
        data={todoData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View className="flex-row items-center justify-between bg-white rounded-xl px-5 py-3 mb-2 mr-5">
            <Checkbox value={item.isDone} />
            <Text
              className="pl-4 font-medium "
              style={item.isDone && { textDecorationLine: "line-through" }}
            >
              {item.title}
            </Text>
            <TouchableOpacity
              onPress={() => {
                alert("Deleted TO-Do " + item.title);
              }}
            >
              <Ionicons
                name="trash"
                size={20}
                color="red"
                className="ml-auto"
              />
            </TouchableOpacity>
          </View>
        )}
      />
      <KeyboardAvoidingView
        behavior="padding"
        keyboardVerticalOffset={10}
        className="px-5 gap-2 mb-5 mr-5 flex-row items-center justify-between"
      >
        <TextInput
          placeholder="Add a new todo..."
          className="border-gray-600 p-3  rounded-xl bg-white flex-1"
        />
        <TouchableOpacity
          onPress={() => {
            alert("New To-Do Added!");
          }}
          className="bg-blue-500 p-2 m-2 rounded mt-2"
        >
          <Ionicons name="add" size={20} color="#fff" />
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
