import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {
  createStaticNavigation,
  StaticParamList,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Image } from "react-native";
import { Home } from "./screens/Home";
import Welcome from "./screens/Welcome";
import SignIn from "./screens/SignIn";
import Chat from "./screens/Chat";
import UserList from "./screens/UserList";

const HomeTabs = createBottomTabNavigator({
  screens: {
    Home: {
      screen: Home,
      options: {
        headerShown: false,
        title: "Feed",
      },
    },
  },
});

const RootStack = createNativeStackNavigator({
  initialRouteName: "Welcome",
  screens: {
    HomeTabs: {
      screen: HomeTabs,
      options: {
        title: "Home",
        headerShown: false,
      },
    },
    Welcome: {
      screen: Welcome,
      options: {
        title: "Home",
        headerShown: false,
      },
    },
    SignIn: {
      screen: SignIn,
      options: {
        title: "Home",
        headerShown: false,
      },
    },
    Chat: {
      screen: Chat,
      options: {
        title: "Home",
        headerShown: false,
      },
    },
    UserList: {
      screen: UserList,
      options: {
        title: "Home",
        headerShown: false,
      },
    },
  },
});

export const Navigation = createStaticNavigation(RootStack);

type RootStackParamList = StaticParamList<typeof RootStack>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
