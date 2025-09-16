import * as ExpoSQLite from "expo-sqlite";

export default class Database {
  private static db: ExpoSQLite.SQLiteDatabase | null = null;

  static dbInit = false;
  static async getDb(): Promise<ExpoSQLite.SQLiteDatabase> {
    try {
      if (!Database.db) {
        Database.db = await ExpoSQLite.openDatabaseAsync("recipe");

        if (!Database.dbInit) {
          await Database.initDB(Database.db);
        }
      }

      return Database.db;
    } catch (error) {
      throw error;
    }
  }

  static async initDB(db: ExpoSQLite.SQLiteDatabase) {
    try {
      const DATABASE_VERSION = 0;

      let { user_version: currentDbVersion } = (await db.getFirstAsync(
        "PRAGMA user_version"
      )) as {
        user_version: number;
      };
      console.log("DATABASE_VERSION", currentDbVersion);
      if (currentDbVersion != DATABASE_VERSION) {
        return;
      }

      await db.execAsync(`
        PRAGMA journal_mode = wal; 
            
        CREATE TABLE IF NOT EXISTS formules (
          id INTEGER NOT NULL, 
          name VARCHAR NOT NULL, 
          unit VARCHAR NOT NULL UNIQUE, 
          description TEXT DEFAULT NULL,
          createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, 
          updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY ("id" AUTOINCREMENT)  
        );

        CREATE TABLE IF NOT EXISTS ingredients (
          id INTEGER NOT NULL, 
          name VARCHAR NOT NULL,
          quantity INTEGER NOT NULL,  
          description TEXT DEFAULT NULL,
          formuleId   INTEGER NOT NULL,
          createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, 
          updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY ("id" AUTOINCREMENT), 
          FOREIGN KEY ("formuleId") REFERENCES "formules"("id") ON DELETE CASCADE 
        );
      `);
    } catch (error) {
      console.log("init db", error);
      throw error;
    }
  }
}
