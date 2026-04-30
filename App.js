import { NavigationContainer } from "@react-navigation/native";
import StackNavigator from "./navigator/StackNavigator";
import FavoritesContextProvider from "./context/favoritesContext";

export default function App() {
  return (
    <FavoritesContextProvider>
      <NavigationContainer>
        <StackNavigator />
      </NavigationContainer>
    </FavoritesContextProvider>
  );
}
