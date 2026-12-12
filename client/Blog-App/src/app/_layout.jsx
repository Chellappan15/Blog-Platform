import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const _layout = () => {
  return (
    <SafeAreaView style = {{flex: 1, backgroundColor: "#0F172A"}}>
      <Stack screenOptions={{headerShown: false}}>
        <Stack.Screen name="(tabs)" options={{ title: "Home" }} />
        <Stack.Screen name="login" options={{ title: "Login" }} />
        <Stack.Screen name="post" options={{ title: "Post" }} />
      </Stack>
    </SafeAreaView>
  )
}

export default _layout;
