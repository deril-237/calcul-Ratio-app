import { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

type MenuProps = {
  anchor: ReactNode;
  children: ReactNode;
  visible: boolean;
};

export default function Menu({ anchor, children, visible }: MenuProps) {
  return (
    <View>
      <View>{anchor}</View>
      <View style={{ ...styles.menu }}>{children}</View>
    </View>
  );
}

function MenuItems({ children }: { children: ReactNode }) {
  return (
    <>
      <View>{children}</View>
    </>
  );
}

Menu.Item = MenuItems;
const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  menu: {
    height: 100,
    borderWidth: 2,
    borderColor: "black",
    borderRadius: 5,
  },
});
