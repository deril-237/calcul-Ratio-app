import FontAwesome from "@expo/vector-icons/FontAwesome";
import { ReactNode, useEffect, useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export type Item<T = any> = {
  label: string;
  value: T;
};

type SelecctProps<T = any> = {
  style?: StyleProp<any>;
  name?: string;
  options?: Item<T>[];
  onChange?: (item?: Item<T>) => void;
  placeholder?: string;
  disabled?: boolean;
  render?: (item: Item, selected: boolean) => ReactNode;
  label?: string;
};

export default function Select<T>({
  style,
  name = "",
  options = [],
  placeholder = "",
  onChange = () => {},
  render,
  disabled,
  label,
}: SelecctProps<T>) {
  const [selected, setSelected] = useState<Item<T> | null>(null);
  const [visible, setVisible] = useState(false);

  const handleSelect = (item: Item) => {
    setSelected(item);
    setVisible(false);
  };

  const displayDropdown = () => {
    if (!disabled) {
      setVisible(true);
    }
  };

  useEffect(() => {
    if (options.length === 0) {
      setSelected(null);
    }
  }, [options]);
  return (
    <View>
      <Pressable onPress={displayDropdown} style={styles.pressable}>
        {label && <Text style={styles.label}>{label}</Text>}
        <View style={[styles.buttonSelect, style]}>
          {selected === null ? (
            <Text style={styles.placeholder}>{placeholder}</Text>
          ) : (
            <Text style={styles.value}>{selected.label}</Text>
          )}
          <FontAwesome name="angle-down" size={20} />
        </View>
      </Pressable>
      <Modal
        transparent
        animationType="fade"
        visible={visible}
        onRequestClose={() => setVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPressOut={() => setVisible(false)}
        >
          <View style={styles.dropdown}>
            <FlatList
              data={options}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.option}
                  onPress={() => handleSelect(item)}
                >
                  {render ? (
                    render(item, item == selected)
                  ) : (
                    <Text style={styles.optionText}>{item.label}</Text>
                  )}
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonSelect: {
    width: "100%",
    height: 40,
    backgroundColor: "#fff",
    borderRadius: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    //borderWidth: 1,
    //borderColor: "#f2bc0bcb",
  },
  value: {
    fontSize: 17,
  },
  dropdownButtonText: {
    fontSize: 16,
    color: "#25292e",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  dropdown: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 5,
    elevation: 5,
  },
  option: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  optionText: {
    fontSize: 16,
    color: "#25292e",
  },
  placeholder: {
    fontSize: 14,
    color: "#333333",
  },
  pressable: {
    gap: 6,
  },
  label: {
    fontSize: 16,
  },
});
