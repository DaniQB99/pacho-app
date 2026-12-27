export type AccountScope = 'shared' | 'personal';

export type EmulatorTab = 'home' | 'transactions' | 'goals' | 'analytics' | 'settings';

export interface Account {
  id: string;
  /** Clave de traducción del nombre. */
  nameKey: string;
  balance: number;
  color: string;
  scope: AccountScope;
}

export type TransactionType = 'expense' | 'income' | 'transfer';

/** Categoría de la app: su nombre es la clave `emulator.categories.{id}`. */
export interface Category {
  id: string;
  emoji: string;
  color: string;
}

export interface Transaction {
  id: string;
  accountId: string;
  /** Descripción que escribe la persona al añadirlo. */
  title?: string;
  /** Con signo: negativo si sale dinero de la cuenta. */
  amount: number;
  type: TransactionType;
  /** Id de la categoría; las transferencias no tienen. */
  category?: string;
  /** Día en formato AAAA-MM-DD. */
  date: string;
  /** Añadido por la persona en la demo: su fecha se muestra como «Hoy». */
  isNew?: boolean;
  paidBy: string;
  scope: AccountScope;
  isRecurring?: boolean;
}

export interface UpcomingPayment {
  id: string;
  titleKey: string;
  amount: number;
  /** Día en formato AAAA-MM-DD. */
  dueDate: string;
  periodicityKey: string;
  emoji: string;
}

interface GoalBase {
  id: string;
  nameKey: string;
  emoji: string;
  scope: AccountScope;
  targetAmount: number;
}

export interface SavingsGoal extends GoalBase {
  kind: 'savings';
  savedAmount: number;
  startDate: string;
  endDate: string;
  onTrack: boolean;
}

/** Límite de gasto de una categoría: lo restante sale de los movimientos. */
export interface BudgetGoal extends GoalBase {
  kind: 'budget';
  categoryId: string;
  periodicityKey: string;
}

export type Goal = SavingsGoal | BudgetGoal;

export interface MockDataState {
  currentUser: {
    id: string;
    name: string;
    email: string;
    avatar: string;
  };
  couple: {
    partnerName: string;
    partnerAvatar: string;
  };
  accounts: Account[];
  safeToSpend: { dailyAmount: number };
  categories: Category[];
  transactions: Transaction[];
  upcomingPayments: UpcomingPayment[];
  goals: Goal[];
}
