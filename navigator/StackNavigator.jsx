import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Pictures from "../screens/Pictures";
import PictureDetails from "../screens/PictureDetails";

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Pictures" component={Pictures} />
      <Stack.Screen name="PictureDetails" component={PictureDetails} />
    </Stack.Navigator>
  );
}
