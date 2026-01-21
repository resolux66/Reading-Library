import { StyleSheet, Text, View, Image } from "react-native";
import Logo from "../assets/favicon.png";
import { Link } from "expo-router";
import ThemedView from "../components/ThemedView";
import Spacer from "../components/Spacer";
import ThemedText from "../components/ThemedText";

const Home = () => {
  return (
    <ThemedView style={styles.container}>
      <Image source={Logo} />
      <ThemedText style={styles.title} title={true}>
        The Number 1
      </ThemedText>
      <Spacer />
      <ThemedText>Reading List App</ThemedText>
      <Spacer />
      <Link href="/login" style={styles.card}>
        Login Page
      </Link>
      <Spacer />
      <Link href="/register" style={styles.card}>
        Register Page
      </Link>
      <Link href="/profile" style={styles.card}>
        Profile Page
      </Link>
      <Spacer />
    </ThemedView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#eee",
    padding: 20,
    borderRadius: 10,
    boxShadow: "4px 4px rgba(0,0,0,0.1)",
  },
});
