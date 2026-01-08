import { Expense, ExpenseCategory } from '../types';

export class MockExpenseRepository {
  async getAllExpenses(): Promise<Expense[]> {
    return [
      {
        id: 1,
        amount: 50,
        description: 'Grocery shopping',
        date: '2025-11-10',
        category: 'groceries' as ExpenseCategory,
        paymentMethod: 'credit_card',
        createdAt: '2025-11-10',
        updatedAt: '2025-11-10',
      },
      {
        id: 2,
        amount: 30,
        description: 'Movie night',
        date: '2025-11-12',
        category: 'entertainment' as ExpenseCategory,
        paymentMethod: 'cash',
        createdAt: '2025-11-12',
        updatedAt: '2025-11-12',
      },
    ];
  }

  async getExpensesByDateRange(startDate: string, endDate: string): Promise<Expense[]> {
    return this.getAllExpenses();
  }

  async getTotalExpensesByDateRange(startDate: string, endDate: string): Promise<number> {
    return 80;
  }

  async getExpenseStatisticsByCategory(startDate?: string, endDate?: string) {
    return [
      { category: 'groceries' as ExpenseCategory, total: 50, count: 1, average: 50 },
      { category: 'entertainment' as ExpenseCategory, total: 30, count: 1, average: 30 },
    ];
  }
}
