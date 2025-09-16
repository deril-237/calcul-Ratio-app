import Database from "@/database";

export class Formule {
  id?: number;
  name: string = "";
  description?: string;
  unit: string = "";
  private ingredients: Ingredient[] = [];

  constructor(formule: { name: string; unit: string; description?: string }) {
    this.name = formule.name;
    this.unit = formule.unit;
    this.description = formule.description;
  }

  async save() {
    try {
      const db = await Database.getDb();
      if (this.id) {
        await db.runAsync(
          "UPDATE formules SET name = ?, unit = ?, description = ? WHERE id = ?",
          [this.name, this.unit, this.description ?? "", this.id]
        );
      } else {
        const result = await db.runAsync(
          "INSERT INTO formules (name, unit, description) VALUES (?, ?, ?)",
          [this.name, this.unit, this.description ?? ""]
        );
        this.id = result.lastInsertRowId;
      }
    } catch (error) {
      throw error;
    }
  }

  static async delete(id: number) {
    const db = await Database.getDb();
    try {
      db.runAsync("DELETE from formule WHERE id = ?", [id]);
    } catch (error) {}
  }

  static async findAll() {
    try {
      const db = await Database.getDb();

      const formules = await db.getAllAsync<Formule>("SELECT * from formules");
      for (let i = 0; i < formules.length; i++) {
        formules[i].ingredients = [];
      }

      return formules;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  static async findById(
    id: number,
    getIngredients?: boolean
  ): Promise<Formule | null> {
    try {
      const db = await Database.getDb();

      const result = await db.getFirstAsync<{
        id: number;
        name: string;
        description: string;
        unit: string;
      }>("SELECT id, name, description, unit FROM formules WHERE id = ?", [id]);

      if (!result) {
        return null;
      }

      const formule = new Formule(result);
      formule.id = result.id;

      if (getIngredients) {
        formule.ingredients = await Ingredient.getIngredientFormule(
          formule.id as number
        );
      }

      return formule;
    } catch (error) {
      throw error;
    }
  }

  async addIngredient({ name, quantity }: { name: string; quantity: number }) {
    try {
      if (!this.id) {
        throw new Error("Please the formule must to have a id");
      }

      const ingredient = new Ingredient(name, quantity, this.id);
      await ingredient.save();
      this.ingredients.push(ingredient);
    } catch (error) {
      throw error;
    }
  }

  async updateIngredient(
    index: number,
    data: { name: string; quantity: number }
  ) {
    try {
      const db = await Database.getDb();
      const ingredient = this.getIngredient(index);
      ingredient.name = data.name;
      ingredient.quantity = data.quantity;
      ingredient.save();
    } catch (error) {
      throw error;
    }
  }

  getIngredients() {
    return this.ingredients;
  }

  getIngredient(index: number) {
    return this.ingredients[index];
  }

  getQuantityOther(indexIngredient: number, quantity: number) {
    const others = this.ingredients.map((ingredient, index, ingredients) => ({
      name: ingredient.name,
      quantity:
        (ingredient.quantity * quantity) /
        ingredients[indexIngredient].quantity,
    }));

    const CurrentSum = others.reduce(
      (sum, ingredient) => sum + ingredient.quantity,
      0
    );
    others.push({
      name: "total",
      quantity: CurrentSum,
    });

    return others;
  }
}

export class Ingredient {
  id?: number;
  name: string;
  quantity: number;
  formuleId: number;

  constructor(name: string, quantity: number, formuleId: number, id?: number) {
    this.name = name;
    this.quantity = quantity;
    this.formuleId = formuleId;
    this.id = id;
  }

  async save() {
    try {
      const db = await Database.getDb();
      if (this.id) {
        await db.runAsync(
          "UPDATE ingredients SET name = ?, quantity = ? WHERE id = ?",
          [this.name, this.quantity, this.id]
        );
      } else {
        const result = await db.runAsync(
          "INSERT INTO ingredients (name, quantity, formuleId) VALUES (?, ?, ?)",
          [this.name, this.quantity, this.formuleId]
        );

        this.id = result.lastInsertRowId;
      }
    } catch (error) {
      throw error;
    }
  }

  static async getIngredientFormule(formuleId: number) {
    try {
      const db = await Database.getDb();
      const sql =
        "SELECT id, name, quantity FROM ingredients WHERE formuleId = ? ";
      const result = await db.getAllAsync<{
        id: number;
        name: string;
        quantity: number;
      }>(sql, [formuleId]);

      return result.map(
        (resultIngredient) =>
          new Ingredient(
            resultIngredient.name,
            resultIngredient.quantity,
            formuleId,
            resultIngredient.id
          )
      );
    } catch (error) {
      throw error;
    }
  }

  static async delete(ingredientId: number) {
    try {
      const db = await Database.getDb();
      db.runAsync("DELETE FROM ingredients WHERE id = ?", [ingredientId]);
    } catch (error) {}
  }
}
