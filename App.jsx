// import 'react-native-url-polyfill/auto'
import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import AuthScreen from "./screens/AuthScreen";
import SecondPage from "./screens/SecondPage";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="SecondPage">
        {/* <Stack.Screen name="AuthScreen" component={AuthScreen}></Stack.Screen> */}
        <Stack.Screen name="SecondPage" component={SecondPage}></Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  )
}