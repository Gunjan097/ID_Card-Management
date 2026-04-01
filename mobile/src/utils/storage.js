import * as SecureStore from "expo-secure-store";

const TOKEN_KEY = "id-card-mobile-token";
const USER_KEY = "id-card-mobile-user";

export const authStorage = {
  async getToken() {
    return SecureStore.getItemAsync(TOKEN_KEY);
  },
  async setToken(token) {
    return SecureStore.setItemAsync(TOKEN_KEY, token);
  },
  async getUser() {
    const raw = await SecureStore.getItemAsync(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  },
  async setUser(user) {
    return SecureStore.setItemAsync(USER_KEY, JSON.stringify(user));
  },
  async clear() {
    await Promise.all([
      SecureStore.deleteItemAsync(TOKEN_KEY),
      SecureStore.deleteItemAsync(USER_KEY),
    ]);
  },
};
