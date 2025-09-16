import { Stack } from "expo-router";

import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    const prepare = async () => {
      try {
        //await Database.initDB();
        await SplashScreen.hideAsync();
      } catch (error) {
        const err = error as Error;
        console.log(error);
        alert(
          "desolé erreur pendant le chargement de l' application s'il vous plait veillez ressayer de la redemarer"
        );
      }
    };

    prepare();
  }, []);

  return (
    <>
      <View style={styles.container}>
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: "#25292e",
            },
            headerShadowVisible: false,
            headerTintColor: "#fff",
            contentStyle: {
              flex: 1,
              backgroundColor: "white",
            },
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="form-formule"
            options={{
              headerStyle: {
                backgroundColor: "#25292e",
              },
              headerShadowVisible: false,
              headerTintColor: "#fff",
              title: "Ajouter une formule",
            }}
          />
          <Stack.Screen
            name="formule/[id]"
            options={{
              title: "Recette",
            }}
          />
        </Stack>
        <StatusBar style="light" />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  laoder: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    backgroundColor: "white",
    flex: 1,
  },
});
