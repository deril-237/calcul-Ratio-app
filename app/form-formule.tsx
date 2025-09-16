import Button from "@/components/ux/Button";
import { Formule } from "@/models";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import TextInput from "../components/ux/TextInput";

export default function FormFormule() {
  const [loading, setLoading] = useState(false);
  const { id: formuleId } = useLocalSearchParams();
  const [formule, setFormule] = useState<Formule>();

  const [name, setName] = useState(formule?.name);
  const [unit, setUnit] = useState(formule?.unit);
  const [description, setDescription] = useState(formule?.description);
  const [errors, setErrors] = useState({
    name: "",
    unit: "",
    description: "",
  });

  useEffect(() => {
    if (!formuleId || Array.isArray(formule)) {
      return;
    }

    Formule.findById(parseInt(formuleId as string))
      .then((formule) => {
        if (formule) {
          setFormule(formule);
          setName(formule.name);
          setDescription(formule.description);
          setUnit(formule.unit);
        }
      })
      .catch((error) => {
        console.log(error);
        alert(
          `Une c'est produite lors du chargement formulaire. S'il vous plait veillez ressayer`
        );
      });
  }, []);

  const validate = () => {
    const regexName = /^[a-zA-Z][\w| +]+$/;
    const regexUnit = /^[a-zA-Z][a-zA-Z]*$/;
    let result = true;

    if (!name || !regexName.test(name)) {
      setErrors({
        ...errors,
        name: "nom de la formule invalide",
      });

      result = false;
    }

    if (!unit) {
      setErrors({
        ...errors,
        unit: "unité invalide",
      });

      result = false;
    }

    return result;
  };

  const save = async () => {
    try {
      if (!validate()) {
        return;
      }
      setLoading(true);

      let formuleId: number;
      if (formule) {
        // update formule
        formule.name = name as string;
        formule.unit = unit as string;
        formule.description = description;
        await formule.save();
        formuleId = formule.id as number;
      } else {
        // add formule
        let newFormule = new Formule({
          name: name as string,
          unit: unit as string,
          description,
        });
        await newFormule.save();
        formuleId = newFormule.id as number;
      }
      router.replace(`/formule/${formuleId}`);
      //router.replace(`formule/${id}`);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: formule ? "Modifier la recette" : "Ajouter une recette",
        }}
      />
      <View style={styles.container}>
        <TextInput
          placeholder="Entrer le nom de la formule"
          label="Nom de la recette"
          error={errors.name}
          onChangeText={setName}
          defaultValue={formule?.name}
          value={name}
        />
        <TextInput
          placeholder="Entrer l'unité des ingredients"
          label="Unité des ingredients"
          error={errors.unit}
          onChangeText={setUnit}
          value={unit}
        />
        <TextInput
          placeholder="Decrivez votre formule"
          multiline={true}
          label="Description"
          error={errors.description}
          onChangeText={setDescription}
          value={description}
        />
        <Button onPress={save} disabled={loading}>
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
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
    marginTop: 30,
    paddingHorizontal: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
  },
});
