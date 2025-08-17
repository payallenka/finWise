/**
 * Database configuration and initialization for PocketBudget app
 * Uses SQLite for local data storage
 */

import SQLite from 'react-native-sqlite-storage';
import { DatabaseConfig } from '../types';

// Enable debugging for SQLite
SQLite.DEBUG(false);
SQLite.enablePromise(true);

export const DATABASE_CONFIG: DatabaseConfig = {
  name: 'PocketBudget.db',
  version: '1.0',
  location: 'default',
} as const;

class DatabaseManager {
  private db: SQLite.SQLiteDatabase | null = null;

  /**
   * Initialize the database connection
   */
  async initializeDatabase(): Promise<void> {
    try {
      console.log('[Database] Initializing database...');

      this.db = await SQLite.openDatabase({
        name: DATABASE_CONFIG.name,
        location: DATABASE_CONFIG.location as any,
      });

      console.log('[Database] Database opened successfully');

      // Run migrations to create tables
      await this.runMigrations();
    } catch (error) {
      console.error('[Database] Failed to initialize database:', error);
      throw error;
    }
  }

  /**
   * Get the database instance
   */
  getDatabase(): SQLite.SQLiteDatabase {
    if (!this.db) {
      throw new Error('Database not initialized. Call initializeDatabase() first.');
    }
    return this.db;
  }

  /**
   * Close the database connection
   */
  async closeDatabase(): Promise<void> {
    if (this.db) {
      console.log('[Database] Closing database...');
      await this.db.close();
      this.db = null;
      console.log('[Database] Database closed successfully');
    }
  }

  /**
   * Run database migrations
   */
  private async runMigrations(): Promise<void> {
    try {
      console.log('[Database] Running migrations...');

      if (!this.db) {
        throw new Error('Database not initialized');
      }

      // Create expenses table
      await this.db.executeSql(`
        CREATE TABLE IF NOT EXISTS expenses (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          amount REAL NOT NULL,
          description TEXT NOT NULL,
          date TEXT NOT NULL,
          category TEXT NOT NULL,
          paymentMethod TEXT NOT NULL,
          createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
          updatedAt TEXT DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Create budgets table
      await this.db.executeSql(`
        CREATE TABLE IF NOT EXISTS budgets (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          category TEXT NOT NULL,
          amount REAL NOT NULL,
          startDate TEXT NOT NULL,
          endDate TEXT NOT NULL,
          createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
          updatedAt TEXT DEFAULT CURRENT_TIMESTAMP,
          UNIQUE(category, startDate, endDate)
        )
      `);

      // Create indexes for better performance
      await this.db.executeSql(`
        CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(date)
      `);

      await this.db.executeSql(`
        CREATE INDEX IF NOT EXISTS idx_expenses_category ON expenses(category)
      `);

      await this.db.executeSql(`
        CREATE INDEX IF NOT EXISTS idx_budgets_category ON budgets(category)
      `);

      await this.db.executeSql(`
        CREATE INDEX IF NOT EXISTS idx_budgets_date_range ON budgets(startDate, endDate)
      `);

      // Create triggers for updating timestamps
      await this.db.executeSql(`
        CREATE TRIGGER IF NOT EXISTS update_expenses_timestamp 
        AFTER UPDATE ON expenses
        FOR EACH ROW
        BEGIN
          UPDATE expenses SET updatedAt = CURRENT_TIMESTAMP WHERE id = NEW.id;
        END
      `);

      await this.db.executeSql(`
        CREATE TRIGGER IF NOT EXISTS update_budgets_timestamp 
        AFTER UPDATE ON budgets
        FOR EACH ROW
        BEGIN
          UPDATE budgets SET updatedAt = CURRENT_TIMESTAMP WHERE id = NEW.id;
        END
      `);

      console.log('[Database] Migrations completed successfully');
    } catch (error) {
      console.error('[Database] Migration failed:', error);
      throw error;
    }
  }

  /**
   * Execute a raw SQL query
   */
  async executeSQL(sql: string, params: any[] = []): Promise<any> {
    try {
      if (!this.db) {
        throw new Error('Database not initialized');
      }

      console.log('[Database] Executing SQL:', sql, params);
      const result = await this.db.executeSql(sql, params);
      return result;
    } catch (error) {
      console.error('[Database] SQL execution failed:', error);
      throw error;
    }
  }

  /**
   * Execute multiple SQL statements in a transaction
   */
  async executeTransaction(statements: Array<{ sql: string; params?: any[] }>): Promise<void> {
    try {
      if (!this.db) {
        throw new Error('Database not initialized');
      }

      await this.db.transaction(async (tx: SQLite.Transaction) => {
        for (const statement of statements) {
          await tx.executeSql(statement.sql, statement.params || []);
        }
      });

      console.log('[Database] Transaction completed successfully');
    } catch (error) {
      console.error('[Database] Transaction failed:', error);
      throw error;
    }
  }

  /**
   * Drop all tables (for testing purposes)
   */
  async dropAllTables(): Promise<void> {
    try {
      if (!this.db) {
        throw new Error('Database not initialized');
      }

      console.log('[Database] Dropping all tables...');

      await this.db.executeSql('DROP TABLE IF EXISTS expenses');
      await this.db.executeSql('DROP TABLE IF EXISTS budgets');

      console.log('[Database] All tables dropped successfully');
    } catch (error) {
      console.error('[Database] Failed to drop tables:', error);
      throw error;
    }
  }

  /**
   * Get database statistics
   */
  async getDatabaseStats(): Promise<{ expenseCount: number; budgetCount: number }> {
    try {
      if (!this.db) {
        throw new Error('Database not initialized');
      }

      const [expenseResult] = await this.db.executeSql('SELECT COUNT(*) as count FROM expenses');
      const [budgetResult] = await this.db.executeSql('SELECT COUNT(*) as count FROM budgets');

      return {
        expenseCount: expenseResult.rows.item(0).count,
        budgetCount: budgetResult.rows.item(0).count,
      };
    } catch (error) {
      console.error('[Database] Failed to get database stats:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const databaseManager = new DatabaseManager();
