import { IngredientComponent } from "@/components/IngredientComponent";
import Select, { Item } from "@/components/ux/Select";
import TextInput from "@/components/ux/TextInput";
import { Formule } from "@/models";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function Composition() {
  const [laoding, setLoading] = useState(true);
  const [formules, setFormules] = useState<Formule[]>([]);
  const [formule, setFormule] = useState<Formule | null>(null);
  const [selectedIngredient, setSelectedIngredient] = useState<Item<number>>();

  const [quantitySelectedIngredient, setQuantitySelectedIngredient] =
    useState<number>();

  useEffect(() => {
    // load formules
    Formule.findAll()
      .then((formules) => setFormules(formules))
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  }, []);

  const onChangeQuantty = (value: string) => {
    if (value) {
      setQuantitySelectedIngredient(parseFloat(value));
    } else {
      setQuantitySelectedIngredient(0);
    }
  };

  const onchageFormule = async (itemFormule?: Item<number>) => {
    if (!itemFormule) {
      return;
    }

    const formule = await Formule.findById(itemFormule.value, true);
    setFormule(formule);
    setQuantitySelectedIngredient(undefined);
  };

  return (
    <>
      <View style={style.container}>
        {laoding ? (
          <ActivityIndicator size={24} />
        ) : formules.length === 0 ? (
          <View>
            <Text>Aucune formule</Text>
            <Link href={"/form-formule"}>
              <Text>ajouter une nouvelle formule</Text>
            </Link>
          </View>
        ) : (
          <>
            <View>
              <Text style={style.title}>
                Calculer en toute simplicité les proportions approprié pour
                votre recette
              </Text>
              <View style={style.form}>
                <Select<number>
                  name="formule"
                  placeholder="choisir une formule"
                  options={formules.map(
                    (formule) =>
                      ({
                        value: formule.id,
                        label: `${formule.name}`,
                      } as Item<number>)
                  )}
                  onChange={onchageFormule}
                  render={(item, selected) => (
                    <Text
                      style={{ backgroundColor: selected ? "#0f0" : "#fff" }}
                    >
                      {item.label}
                    </Text>
                  )}
                  label="Recette"
                />
                <Select<number>
                  name="ingredients"
                  placeholder="choisir un ingredient"
                  options={
                    formule
                      ? formule.getIngredients().map((ingredient, index) => ({
                          value: index,
                          label: `${ingredient.name} (${ingredient.quantity} ${formule.unit})`,
                        }))
                      : []
                  }
                  onChange={setSelectedIngredient}
                  disabled={
                    !formule || formule.getIngredients().length === 0
                      ? true
                      : false
                  }
                  label="Ingredient"
                />
                <TextInput
                  placeholder="entrer la quantité que vous disposez"
                  keyboardType="numeric"
                  value={
                    quantitySelectedIngredient
                      ? quantitySelectedIngredient.toString()
                      : undefined
                  }
                  onChangeText={onChangeQuantty}
                  readOnly={formule?.getIngredients().length === 0}
                  style={{ borderWidth: 0, height: 40 }}
                  label="Quantité"
                />
              </View>
            </View>
            <View>
              {!formule ? (
                <Text style={style.noFormuleSelected}>
                  Aucune formule n'a été selectionné
                </Text>
              ) : (
                <>
                  <Text style={style.sectionTitle}>Ingredients</Text>
                  {formule.getIngredients().length === 0 ? (
                    <Text style={style.noIngredient}>
                      Aucun ingredient dans cette recette veillez rajoutez un
                      ingredient a cette recette
                    </Text>
                  ) : (
                    <Text>dfd</Text>
                  )}
                  {selectedIngredient && quantitySelectedIngredient ? (
                    <>
                      {formule
                        .getQuantityOther(
                          selectedIngredient.value,
                          quantitySelectedIngredient
                        )
                        .map((ingredient, index) => (
                          <IngredientComponent
                            key={ingredient.name}
                            unit={formule.unit}
                            {...ingredient}
                          />
                        ))}
                    </>
                  ) : (
                    formule
                      .getIngredients()
                      .map((ingredient, index) => (
                        <IngredientComponent
                          key={ingredient.name}
                          unit={formule.unit}
                          name={ingredient.name}
                          quantity={0}
                        />
                      ))
                  )}
                </>
              )}
            </View>
          </>
        )}
      </View>
    </>
  );
}

const style = StyleSheet.create({
  container: {
    paddingVertical: 30,
    flex: 1,
    paddingHorizontal: 10,
    gap: 20,
  },
  form: {
    gap: 6,
  },
  ingredientRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3, // Android shadow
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
  sectionTitle: {
    fontSize: 22,
    fontWeight: "500",
    marginBottom: 10,
    color: "#333",
  },
  title: {
    fontSize: 18,
    marginBottom: 10,
    textAlign: "center",
    textIndent: "indent",
    fontFamily: "",
  },
  noFormuleSelected: {
    textAlign: "center",
    fontSize: 16,
    marginTop: 10,
  },
  noIngredient: {
    fontSize: 16,
    textAlign: "center",
  },
});
