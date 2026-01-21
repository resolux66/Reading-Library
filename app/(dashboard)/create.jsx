import {
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { useBooks } from "../../hooks/useBooks";
import { useState } from "react";
import { useRouter } from "expo-router";

import ThemedView from "../../components/ThemedView";
import Spacer from "../../components/Spacer";
import ThemedText from "../../components/ThemedText";
import ThemedButton from "../../components/ThemedButton";
import ThemedTextInput from "../../components/ThemedTextInput";

const Create = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const { addBook } = useBooks();
  const router = useRouter();

  const handleSubmit = async () => {
    if (!title || !author || !description) {
      alert("Please fill in all fields");
      return;
    } else {
      setLoading(true);
      try {
        await addBook({ title, author, description });
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
        setTitle("");
        setAuthor("");
        setDescription("");

        router.replace("/books");
      }
    }
  };
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemedView style={styles.container}>
        <ThemedText tittle={true} style={styles.heading}>
          Add a New Book
        </ThemedText>
        <Spacer />
        <ThemedTextInput
          style={styles.input}
          placeholder="BookTitle"
          onChangeText={setTitle}
          value={title}
        />
        <Spacer />
        <ThemedTextInput
          style={styles.input}
          placeholder="Author"
          onChangeText={setAuthor}
          value={author}
        />
        <Spacer />
        <ThemedTextInput
          style={styles.multiline}
          placeholder="Description"
          onChangeText={setDescription}
          value={description}
          multiline={true}
          numberOfLines={4}
        />
        <Spacer />
        <ThemedButton onPress={handleSubmit} disabled={loading}>
          <Text style={{ color: "#fff" }}>
            {loading ? "Saving..." : "Add Book"}
          </Text>
        </ThemedButton>
        <Spacer />
      </ThemedView>
    </TouchableWithoutFeedback>
  );
};

export default Create;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  heading: {
    fontSize: 18,
    textAlign: "center",
    fontWeight: "bold",
  },
  input: {
    padding: 20,
    borderRadius: 6,
    alignSelf: "stretch",
    marginHorizontal: 40,
  },
  multiline: {
    padding: 20,
    borderRadius: 6,
    alignSelf: "stretch",
    marginHorizontal: 40,
    minHeight: 100,
  },
});
