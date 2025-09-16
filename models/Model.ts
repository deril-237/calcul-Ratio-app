import Database from "@/database";

abstract class Moldel {
  getDb() {
    return Database.getDb();
  }
}
