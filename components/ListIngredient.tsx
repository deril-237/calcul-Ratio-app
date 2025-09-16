import AntDesign from "@expo/vector-icons/AntDesign";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Octicons from "@expo/vector-icons/Octicons";
import { useEffect, useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ingredient } from "../models";
import FormIngredient from "./FormIngredient";
import Button from "./ux/Button";

type ListIngredientsProps = {
  formuleId: number;
  unit: string;
};

export default function ListIngredients({
  formuleId,
  unit,
}: ListIngredientsProps) {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [ingredientSelected, setIngredientSelected] =
    useState<Ingredient | null>(null);

  const loadIngredients = async () => {
    try {
      const ingredients = await Ingredient.getIngredientFormule(formuleId);
      setIngredients(ingredients);
    } catch (error) {
      alert(
        "Desolé une erreur c'est produiit du chargement des ingredients. redemarer l'application"
      );
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const onClickAdd = () => {
    setIsFormOpen(true);
    setIngredientSelected(null);
  };

  const add = async (data: { name: string; quantity: number }) => {
    try {
      const ingredient = new Ingredient(data.name, data.quantity, formuleId);
      await ingredient.save();
      await loadIngredients();
      setIsFormOpen(false);
      alert("L' ingredient a été ajouté avec success");
    } catch (error) {
      alert(
        "Desolé une erreur c'est produiit lors de l'enregistrement de l'ingredient svp veillez ressayer"
      );
      console.log(error);
    }
    return;
  };

  const update = async (
    id: number,
    data: { name: string; quantity: number }
  ) => {
    try {
      const ingredient = new Ingredient(
        data.name,
        data.quantity,
        formuleId,
        id
      );
      await ingredient.save();
      await loadIngredients();
      setIsFormOpen(false);
      alert("L'ingredient a été mofidifer avec succes");
    } catch (error) {
      alert(
        "Desolé une erreur c'est produiit du chargement des ingredients. redemarer l'application"
      );
      console.log(error);
    }
  };

  const onClickUpdate = (ingredient: Ingredient) => {
    setIngredientSelected(ingredient);
    setIsFormOpen(true);
  };

  const onClickDelete = async (ingredientId: number) => {
    try {
      Ingredient.delete(ingredientId as number);
      await loadIngredients();
    } catch (error) {
      alert(
        "Desolé une erreur c'est produiit du chargement des ingredients. redemarer l'application"
      );
      console.log(error);
    }
  };

  // load ingredients
  useEffect(() => {
    loadIngredients();
  }, []);

  return (
    <View>
      <Text style={styles.sectionTitle}>Ingrédients</Text>
      {ingredients.length === 0 ? (
        <View>
          <Text>Aucun ingredients pour cette recette</Text>
          <View style={styles.containerAddButton}>
            <Button style={styles.addButton} onPress={onClickAdd}>
              <AntDesign name="plus" size={18} color="white" />
              <Text style={[styles.buttonText, { fontSize: 14 }]}>Ajouter</Text>
            </Button>
          </View>
        </View>
      ) : (
        <>
          <Pressable style={styles.containerIconAdd} onPress={onClickAdd}>
            <Octicons name="plus-circle" size={24} color="black" />
          </Pressable>
          <FlatList<Ingredient>
            data={ingredients}
            keyExtractor={(item) => (item.id as number).toString()}
            renderItem={({ item }) => (
              <View style={styles.ingredientRow}>
                <View>
                  <Text style={styles.ingredientName}>{item.name}</Text>
                  <Text style={styles.ingredientQty}>
                    {item.quantity} {unit}
                  </Text>
                </View>

                <View style={styles.buttonsRow}>
                  <Button
                    style={styles.editButton}
                    onPress={() => onClickUpdate(item)}
                  >
                    <Text style={styles.buttonText}>Modifier</Text>
                  </Button>
                  <Button
                    style={styles.deleteButton}
                    onPress={() => onClickDelete(item.id as number)}
                  >
                    <Text style={styles.buttonText}>Supprimer</Text>
                  </Button>
                </View>
              </View>
            )}
          />
        </>
      )}
      <Modal visible={isFormOpen} transparent>
        <View style={styles.modal}>
          <View style={styles.contentModal}>
            <Pressable
              style={{ alignItems: "flex-end", marginRight: 10 }}
              onPressOut={() => setIsFormOpen(false)}
            >
              <FontAwesome6 name="xmark" size={24} color="black" />
            </Pressable>
            <FormIngredient
              add={add}
              update={update}
              ingredient={ingredientSelected}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const PRIMARY_COLOR = "#ffd33d";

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
  ingredientQty: {
    fontSize: 18,
    color: "#555",
  },
  buttonsRow: {
    flexDirection: "row",
    gap: 8,
  },
  editButton: {
    backgroundColor: PRIMARY_COLOR,
    marginRight: 6,
  },
  deleteButton: {
    backgroundColor: "#e74c3c",
  },
  addButton: {
    width: "auto",
    backgroundColor: "#249924e1",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 6,
  },
  containerAddButton: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#fff",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 1,
    color: "#333",
  },
  modal: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  contentModal: {
    width: "100%",
    backgroundColor: "white",
    padding: 10,
    paddingVertical: 20,
    borderRadius: 10,
  },
  containerIconAdd: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: 15,
  },
});
