// import { Budget, BudgetProgress } from '../types';

// export class MockBudgetRepository {
//   async getAllBudgets(): Promise<Budget[]> {
//     return [
//       {
//         id: '1',
//         category: 'groceries',
//         amount: 500,
//         startDate: '2025-11-01',
//         endDate: '2025-11-30',
//         createdAt: '2025-11-01',
//         updatedAt: '2025-11-01',
//       },
//       {
//         id: '2',
//         category: 'entertainment',
//         amount: 200,
//         startDate: '2025-11-01',
//         endDate: '2025-11-30',
//         createdAt: '2025-11-01',
//         updatedAt: '2025-11-01',
//       },
//     ];
//   }

//   async getAllBudgetProgress(): Promise<BudgetProgress[]> {
//     return [
//       {
//         budget: {
//           id: '1',
//           category: 'groceries',
//           amount: 500,
//           startDate: '2025-11-01',
//           endDate: '2025-11-30',
//           createdAt: '2025-11-01',
//           updatedAt: '2025-11-01',
//         },
//         spent: 350,
//         remaining: 150,
//         percentage: 70,
//         isOverBudget: false,
//         isWarning: false,
//       },
//       {
//         budget: {
//           id: '2',
//           category: 'entertainment',
//           amount: 200,
//           startDate: '2025-11-01',
//           endDate: '2025-11-30',
//           createdAt: '2025-11-01',
//           updatedAt: '2025-11-01',
//         },
//         spent: 180,
//         remaining: 20,
//         percentage: 90,
//         isOverBudget: false,
//         isWarning: true,
//       },
//     ];
//   }
// }
