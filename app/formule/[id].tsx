import ListIngredients from "@/components/ListIngredient";
import { Formule } from "@/models";
import { MaterialIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const FormuleDetailsScreen = () => {
  const { id: formuleId } = useLocalSearchParams<{ id: string }>();

  const [formule, setFormule] = useState<Formule | null>();
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // we load formule
    const fetchFormule = async () => {
      try {
        const formule = await Formule.findById(parseInt(formuleId));
        setFormule(formule);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchFormule();
  }, []);

  return (
    <>
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator />
        </View>
      ) : !formule ? (
        <View style={styles.center}>
          <Text>Cette formule n'existe</Text>
        </View>
      ) : (
        <View style={styles.container}>
          <View>
            <Text style={styles.title}>{formule.name}</Text>

            {formule.description ? (
              <Text style={styles.description}>{formule.description}</Text>
            ) : null}
            <Text style={styles.unit}>Unité utilisée : {formule.unit}</Text>

            <View
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "flex-start",
              }}
            ></View>
          </View>

          <ListIngredients
            formuleId={formule.id as number}
            unit={formule.unit}
          />

          <TouchableOpacity
            style={styles.fab}
            onPress={() => router.push(`/form-formule?id=${formule.id}`)}
          >
            <MaterialIcons name="edit" size={24} color="white" />
          </TouchableOpacity>
        </View>
      )}
    </>
  );
};

export default FormuleDetailsScreen;

const PRIMARY_COLOR = "#ffd33d";

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
    //backgroundColor: "white",
    padding: 16,
    gap: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#222",
  },
  description: {
    fontSize: 14,
    color: "#555",
    marginBottom: 8,
  },
  unit: {
    fontSize: 14,
    fontStyle: "italic",
    color: "#777",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    color: "#333",
  },
  ingredientQty: {
    fontSize: 14,
    color: "#555",
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },

  fab: {
    position: "absolute",
    right: 20,
    bottom: 30,
    backgroundColor: PRIMARY_COLOR,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
});
