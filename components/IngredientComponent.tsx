import { StyleSheet, Text, View } from "react-native";
type IngredientComponentProps = {
  quantity: number;
  name: string;
  unit: string;
};

export function IngredientComponent({
  name,
  quantity,
  unit,
}: IngredientComponentProps) {
  return (
    <View style={styles.ingredientRow}>
      <Text style={[styles.ingredientName, name === "total" && styles.total]}>
        {name}
      </Text>
      <Text style={styles.ingredientQty}>
        {quantity.toFixed(2)} {unit}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ingredientRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 10,
    elevation: 1, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },

  ingredientName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  total: {
    //color: "#249924e1",
    color: "#e74c3c",
    textTransform: "capitalize",
  },
  ingredientQty: {
    fontSize: 18,
    color: "#555",
  },
});
