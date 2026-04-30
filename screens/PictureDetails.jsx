import { Image, StyleSheet, View } from "react-native";
import { pictures } from "../data/data";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useContext, useEffect } from "react";
import FavoritesContextProvider, {
  FavoritesContext,
} from "../context/favoritesContext";

export default function PictureDetails({ route, navigation }) {
  const favoritesCtx = useContext(FavoritesContextProvider);
  const uri = pictures.find((picture) => picture.id === route.params.id).url;

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <MaterialIcons name="favorite-outline" size={24} color="black" />
      ),
    });
  }, [navigation]);

  return <Image style={styles.image} source={{ uri }} />;
}

const styles = StyleSheet.create({
  image: {
    flex: 1,
  },
});
