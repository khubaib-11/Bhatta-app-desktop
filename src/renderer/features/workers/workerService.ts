// Define what a "Worker" looks like
export interface Worker {
  id: number;
  name: string; // Urdu Name
  role: string; // Job Type
  balance: number; // Peshgi (Negative) or Amanat (Positive)
  joinDate: string;
}

// NEW: Transaction Interface
export interface Transaction {
  id: number;
  date: string; // ISO Date
  type: 'ADVANCE' | 'PRODUCTION' | 'BONUS'; // Type of transaction
  description: string; // Urdu description
  amount: number; // Negative for Advance, Positive for Work
  balanceAfter: number; // Running balance
}

// Temporary "Database" in RAM
let workersDB: Worker[] = [
  {
    id: 1,
    name: 'احمد علی',
    role: 'Pathera',
    balance: -5000,
    joinDate: '2023-01-01',
  },
  {
    id: 2,
    name: 'محمد اسلم',
    role: 'Bharai',
    balance: 1200,
    joinDate: '2023-02-15',
  },
];

export const getWorkers = (): Promise<Worker[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...workersDB]), 300); // Simulate network delay
  });
};

export const createWorker = (
  worker: Omit<Worker, 'id' | 'joinDate'>,
): Promise<Worker> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newWorker = {
        ...worker,
        id: Date.now(),
        joinDate: new Date().toISOString().split('T')[0],
      };
      workersDB = [newWorker, ...workersDB]; // Add to top
      resolve(newWorker);
    }, 500);
  });
};

// NEW: Mock Transactions Generator
export const getWorkerTransactions = (
  workerId: number,
): Promise<Transaction[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Mock data: Simulating a week of work and some cash taken
      resolve([
        {
          id: 1,
          date: '2023-10-01T08:30:00',
          type: 'ADVANCE',
          description: 'نقد پیشگی (Cash Advance)',
          amount: -5000,
          balanceAfter: -5000,
        },
        {
          id: 2,
          date: '2023-10-02T17:00:00',
          type: 'PRODUCTION',
          description: '1500 اینٹ (Bricks) @ 1200 rate',
          amount: 1800,
          balanceAfter: -3200,
        },
        {
          id: 3,
          date: '2023-10-03T17:15:00',
          type: 'PRODUCTION',
          description: '1400 اینٹ (Bricks) @ 1200 rate',
          amount: 1680,
          balanceAfter: -1520,
        },
        {
          id: 4,
          date: '2023-10-05T09:00:00',
          type: 'ADVANCE',
          description: 'راشن کا خرچہ (Ration Expense)',
          amount: -2000,
          balanceAfter: -3520,
        },
      ]);
    }, 300);
  });
};
