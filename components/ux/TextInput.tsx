import { ComponentPropsWithRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput as TextInputRN,
  TextInputProps as TextInputRNProps,
  View,
} from "react-native";

export type TextInputProps = TextInputRNProps & {
  label?: string;
  error?: string;
} & ComponentPropsWithRef<typeof TextInputRN>;

export default function TextInput({
  label,
  error,
  style,
  ...reset
}: TextInputProps) {
  const [isFucused, setFucused] = useState(false);

  const onFucus = () => {
    setFucused(true);
  };

  const onLoseFucus = () => {
    setFucused(false);
  };

  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View>
        <TextInputRN
          style={[styles.input, style, isFucused && styles.fucus]}
          {...reset}
        />
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  input: {
    width: "100%",
    height: 45,
    backgroundColor: "white",
    borderRadius: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    //borderColor: "#5120e7f7",
    borderWidth: 1,
    borderColor: "#f2bc0bcb",
  },
  label: {
    fontSize: 16,
    //textTransform: "capitalize",
  },
  error: {
    fontSize: 16,
    //textTransform: "capitalize",
    color: "#FB6A10",
  },
  fucus: {
    borderWidth: 1.5,
    borderColor: "#ffd33d",
  },
});
