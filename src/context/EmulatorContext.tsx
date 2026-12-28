import React, { createContext, useContext, useState } from 'react';
import initialMockData from '../data/mock-data.json';
import { Account, Transaction, TransactionType, EmulatorTab, MockDataState } from '../types/emulator';

/** Día en el que transcurre la demo: los movimientos nuevos se apuntan aquí. */
export const DEMO_TODAY = '2026-10-26';

interface AddTransactionParams {
  /** Descripción escrita por la persona (opcional). */
  title?: string;
  /** Importe en positivo: el signo lo pone el tipo. */
  amount: number;
  type: TransactionType;
  accountId: string;
  /** Cuenta que recibe el dinero; solo en transferencias. */
  targetAccountId?: string;
  categoryId?: string;
}

/** Copia nueva de los datos de ejemplo, para que la demo nunca toque el original. */
const createInitialData = () => structuredClone(initialMockData) as MockDataState;

const addCents = (a: number, b: number) => Number((a + b).toFixed(2));

interface EmulatorContextType {
  data: MockDataState;
  activeAccount: Account;
  activeAccountId: string;
  activeAccountIndex: number;
  activeTab: EmulatorTab;
  setActiveTab: (tab: EmulatorTab) => void;
  openSettings: () => void;
  closeSettings: () => void;
  setActiveAccountId: (id: string) => void;
  selectNextAccount: () => void;
  selectPrevAccount: () => void;
  isBalanceHidden: boolean;
  toggleBalanceVisibility: () => void;
  addTransaction: (params: AddTransactionParams) => void;
  resetEmulator: () => void;
}

const EmulatorContext = createContext<EmulatorContextType | undefined>(undefined);

export const EmulatorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<MockDataState>(createInitialData);
  const [activeAccountId, setActiveAccountId] = useState<string>('acc-principal');
  const [isBalanceHidden, setIsBalanceHidden] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<EmulatorTab>('home');
  const [previousTab, setPreviousTab] = useState<EmulatorTab>('home');

  const activeAccountIndex = Math.max(
    0,
    data.accounts.findIndex(a => a.id === activeAccountId)
  );
  const activeAccount = data.accounts[activeAccountIndex] || data.accounts[0];

  const selectNextAccount = () => {
    const nextIndex = (activeAccountIndex + 1) % data.accounts.length;
    setActiveAccountId(data.accounts[nextIndex].id);
  };

  const selectPrevAccount = () => {
    const prevIndex = (activeAccountIndex - 1 + data.accounts.length) % data.accounts.length;
    setActiveAccountId(data.accounts[prevIndex].id);
  };

  const toggleBalanceVisibility = () => {
    setIsBalanceHidden(prev => !prev);
  };

  const openSettings = () => {
    if (activeTab !== 'settings') {
      setPreviousTab(activeTab);
    }
    setActiveTab('settings');
  };

  const closeSettings = () => {
    setActiveTab(previousTab || 'home');
  };

  const addTransaction = ({ title, amount, type, accountId, targetAccountId, categoryId }: AddTransactionParams) => {
    setData(prev => {
      const signedAmount = type === 'income' ? amount : -amount;
      const newTx: Transaction = {
        id: `tx-${Date.now()}`,
        accountId,
        title,
        amount: signedAmount,
        type,
        category: categoryId,
        date: DEMO_TODAY,
        isNew: true,
        paidBy: prev.currentUser.name,
        scope: prev.accounts.find(acc => acc.id === accountId)?.scope ?? 'personal',
      };

      return {
        ...prev,
        accounts: prev.accounts.map(acc => {
          if (acc.id === accountId) return { ...acc, balance: addCents(acc.balance, signedAmount) };
          if (type === 'transfer' && acc.id === targetAccountId) return { ...acc, balance: addCents(acc.balance, amount) };
          return acc;
        }),
        safeToSpend:
          type === 'expense'
            ? { dailyAmount: addCents(prev.safeToSpend.dailyAmount, -amount) }
            : prev.safeToSpend,
        transactions: [newTx, ...prev.transactions],
      };
    });
  };

  const resetEmulator = () => {
    setData(createInitialData());
    setActiveAccountId('acc-principal');
    setActiveTab('home');
    setPreviousTab('home');
    setIsBalanceHidden(false);
  };

  return (
    <EmulatorContext.Provider
      value={{
        data,
        activeAccount,
        activeAccountId,
        activeAccountIndex,
        activeTab,
        setActiveTab,
        openSettings,
        closeSettings,
        setActiveAccountId,
        selectNextAccount,
        selectPrevAccount,
        isBalanceHidden,
        toggleBalanceVisibility,
        addTransaction,
        resetEmulator,
      }}
    >
      {children}
    </EmulatorContext.Provider>
  );
};

export const useEmulator = () => {
  const context = useContext(EmulatorContext);
  if (!context) throw new Error('useEmulator must be used within EmulatorProvider');
  return context;
};
