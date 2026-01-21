import { Client, Account, Avatars, Databases } from "react-native-appwrite";

export const client = new Client()
  .setProject("696a625700377e4ed8ec")
  .setEndpoint("https://fra.cloud.appwrite.io/v1");

export const account = new Account(client);
export const avatars = new Avatars(client);
export const databases = new Databases(client);
