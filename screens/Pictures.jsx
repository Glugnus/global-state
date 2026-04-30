import { FlatList, Image, Pressable, StyleSheet, View } from "react-native";
import { pictures } from "../data/data";

export default function Pictures({ navigation }) {
  return (
    <FlatList
      data={pictures}
      numColumns={2}
      renderItem={({ item }) => (
        <Pressable
          style={styles.imageContainer}
          onPress={() => navigation.navigate("PictureDetails", { id: item.id })}
        >
          <Image source={{ uri: item.url }} style={styles.image} />
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  imageContainer: {
    flex: 0.5,
    padding: 8,
  },
  image: {
    flex: 1,
    height: 360,
    borderRadius: 8,
  },
});
