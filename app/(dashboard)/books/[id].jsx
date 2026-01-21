import { StyleSheet, Text } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useBooks } from "../../../hooks/useBooks";
import { useEffect, useState } from "react";
import { Colors } from "../../../constants/Colors";

import ThemedButton from "../../../components/ThemedButton";
import ThemedText from "../../../components/ThemedText";
import ThemedView from "../../../components/ThemedView";
import ThemedCard from "../../../components/ThemedCard";
import Spacer from "../../../components/Spacer";
import ThemedLoader from "../../../components/ThemedLoader";

const BookDetails = () => {
  const [books, setBooks] = useState(null);

  const { id } = useLocalSearchParams();

  const { fetchBookById, deleteBook } = useBooks();
  const router = useRouter();

  const handleDelete = async () => {
    try {
      await deleteBook(id);
      setBooks(null);
    } catch (error) {
      console.log(error);
    } finally {
      router.replace("/books");
    }
  };

  useEffect(() => {
    async function loadBook() {
      const bookData = await fetchBookById(id);
      setBooks(bookData);
    }

    loadBook();
  }, [id]);

  if (!books) {
    return (
      <ThemedView style={styles.container} safe={true}>
        <ThemedLoader />
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container} safe={true}>
      <ThemedCard style={styles.card}>
        <ThemedText style={styles.title}>{books?.title}</ThemedText>
        <ThemedText>Written by {books?.author}</ThemedText>
        <Spacer />
        <ThemedText title={true}>Book description:</ThemedText>
        <Spacer height={10} />
        <ThemedText>{books?.description}</ThemedText>
      </ThemedCard>
      <ThemedButton style={styles.delete} onPress={handleDelete}>
        <Text style={{ color: "#f2f2f2", textAlign: "center" }}>
          Delete Book
        </Text>
      </ThemedButton>
    </ThemedView>
  );
};

export default BookDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  card: {
    margin: 20,
  },
  title: {
    fontSize: 22,
    marginVertical: 10,
  },
  delete: {
    marginTop: 40,
    backgroundColor: Colors.warning,
    width: 200,
    allignSelf: "center",
  },
});
