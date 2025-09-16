import { Pressable, StyleSheet, TouchableOpacityProps } from "react-native";

type Props = TouchableOpacityProps & {
  color?: string; // background color button
  variant?: "success" | "danger" | "warning";
};

export default function Button({
  children,
  variant = "success",
  color,
  style,
  disabled,
  ...reset
}: Props) {
  return (
    <Pressable
      style={[
        styles.button,
        disabled ? { opacity: 0.8 } : undefined,
        styles[variant],
        style,
      ]}
      {...reset}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  success: {
    backgroundColor: "#249924e1",
    color: "#ffffff",
  },
  warning: {
    backgroundColor: "#f2bc0bcb",
  },
  danger: {},
  info: {},
});
