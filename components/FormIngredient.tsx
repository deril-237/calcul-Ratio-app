import { Ingredient } from "@/models";
import { useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import Button from "./ux/Button";
import TextInput from "./ux/TextInput";

type FormIngredientProps = {
  add: (data: { name: string; quantity: number }) => Promise<void>;
  update: (
    id: number,
    data: { name: string; quantity: number }
  ) => Promise<void>;
  ingredient?: Ingredient | null;
};

export default function FormIngredient({
  add,
  update,
  ingredient,
}: FormIngredientProps) {
  const [name, setName] = useState<string>(ingredient?.name ?? "");
  const [quantity, setQuantity] = useState<number | undefined>(
    ingredient?.quantity
  );
  const [errors, setErrors] = useState<{ name: string; quantity: string }>({
    name: "",
    quantity: "",
  });
  const [loading, setLoading] = useState(false);
  const valid = () => {
    let result = true;
    const regexName = /^[a-zA-Z][\w| +]+$/;

    if (!quantity) {
      setErrors((errors) => ({
        ...errors,
        quantity: "S'il vous plait entrer la quantité de l'ingredient",
      }));
      result = false;
    }

    if (!name) {
      setErrors((errors) => ({
        ...errors,
        name: "Entrer un nom valide",
      }));

      result = false;
    }

    return result
      ? { name: name as string, quantity: quantity as number }
      : null;
  };

  const onSubmit = async () => {
    const data = valid();
    if (!data) {
      return;
    }
    try {
      setLoading(true);
      if (ingredient) {
        await update(ingredient.id as number, data);
      } else {
        await add(data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <View>
        <View>
          <Text style={styles.title}>
            {ingredient ? "Modifier un ingredient" : "Ajouter un ingredient"}
          </Text>
        </View>
        <View style={styles.form}>
          <TextInput
            label="Nom"
            placeholder="Entrer le nom de l'ingredient"
            style={styles.textInput}
            onChangeText={setName}
            value={name}
            error={errors.name}
          />
          <TextInput
            label="Quantité"
            placeholder="Entrer la quantité de l'ingredient"
            style={styles.textInput}
            keyboardType="numeric"
            onChangeText={(text) => {
              setQuantity(parseFloat(text));
            }}
            value={quantity ? quantity?.toString() : undefined}
            error={errors.quantity}
          />
          <Button
            variant={ingredient ? "warning" : "success"}
            onPress={onSubmit}
            disabled={loading}
          >
            {!loading ? (
              <Text style={styles.buttonText}>Enregistrer</Text>
            ) : (
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  gap: 18,
                }}
              >
                <ActivityIndicator color={"white"} size={24} />
                <Text style={styles.buttonText}>Enregistrement en cour</Text>
              </View>
            )}
          </Button>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  form: {
    marginTop: 10,
    paddingHorizontal: 6,
    gap: 20,
  },
  textInput: {
    backgroundColor: "#f8f8f8f5",
    //backgroundColor: "black",
    //borderWidth: 1,
    borderRadius: 5,
    //borderColor: "#f8f8f8f5",
    width: "100%",
  },
  inputFocus: {
    borderColor: "#ffd33d",
  },
  title: {
    fontSize: 20,
    textAlign: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
  },
});
