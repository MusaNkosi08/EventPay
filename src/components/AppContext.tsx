import React, { createContext, useContext, useState, ReactNode } from 'react';
import { toast } from 'sonner@2.0.3';

interface Transaction {
  id: string;
  type: 'payment' | 'topup' | 'refund' | 'transfer';
  merchant: string;
  item: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  date: string;
  location: string;
  recipient?: string;
}

interface AppState {
  balance: number;
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id' | 'date' | 'status'>) => void;
  topUpWallet: (amount: number) => void;
  makePayment: (amount: number, merchant: string, item: string, location: string) => boolean;
  sendMoney: (amount: number, recipient: string) => boolean;
}

const AppContext = createContext<AppState | undefined>(undefined);

const initialTransactions: Transaction[] = [
  {
    id: 'TXN-1734567890',
    type: 'payment',
    merchant: 'Burger Barn',
    item: '2x Gourmet Burger + Fries',
    amount: -85.50,
    status: 'completed',
    date: '2025-01-15T14:30:00',
    location: 'Food Court A'
  },
  {
    id: 'TXN-1734567889',
    type: 'payment',
    merchant: 'Festival Merch',
    item: 'Spring Festival T-Shirt',
    amount: -120.00,
    status: 'completed',
    date: '2025-01-15T12:15:00',
    location: 'Merchandise Tent'
  },
  {
    id: 'TXN-1734567888',
    type: 'topup',
    merchant: 'GroovePay',
    item: 'Wallet Top-up',
    amount: 500.00,
    status: 'completed',
    date: '2025-01-15T10:00:00',
    location: 'Mobile App'
  },
  {
    id: 'TXN-1734567887',
    type: 'payment',
    merchant: 'Craft Beer Corner',
    item: '3x Local Craft Beer',
    amount: -95.00,
    status: 'completed',
    date: '2025-01-14T19:45:00',
    location: 'Beverage Area'
  }
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [balance, setBalance] = useState(450.75);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);

  const addTransaction = (transactionData: Omit<Transaction, 'id' | 'date' | 'status'>) => {
    const newTransaction: Transaction = {
      ...transactionData,
      id: 'TXN-' + Date.now(),
      date: new Date().toISOString(),
      status: 'completed'
    };
    
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const topUpWallet = (amount: number) => {
    if (amount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    setBalance(prev => prev + amount);
    addTransaction({
      type: 'topup',
      merchant: 'GroovePay',
      item: 'Wallet Top-up',
      amount: amount,
      location: 'Mobile App'
    });

    toast.success(`Successfully added R${amount.toFixed(2)} to your wallet!`, {
      description: `New balance: R${(balance + amount).toFixed(2)}`
    });
  };

  const makePayment = (amount: number, merchant: string, item: string, location: string): boolean => {
    if (amount > balance) {
      toast.error('Insufficient balance', {
        description: `You need R${(amount - balance).toFixed(2)} more to complete this payment`
      });
      return false;
    }

    setBalance(prev => prev - amount);
    addTransaction({
      type: 'payment',
      merchant,
      item,
      amount: -amount,
      location
    });

    toast.success(`Payment successful!`, {
      description: `R${amount.toFixed(2)} paid to ${merchant}`
    });

    return true;
  };

  const sendMoney = (amount: number, recipient: string): boolean => {
    if (amount <= 0) {
      toast.error('Please enter a valid amount');
      return false;
    }

    if (amount > balance) {
      toast.error('Insufficient balance', {
        description: `You need R${(amount - balance).toFixed(2)} more to send this amount`
      });
      return false;
    }

    setBalance(prev => prev - amount);
    addTransaction({
      type: 'transfer',
      merchant: 'GroovePay Transfer',
      item: `Money transfer to ${recipient}`,
      amount: -amount,
      location: 'Mobile App',
      recipient
    });

    // Simulate SMS notification
    toast.success(`Money sent successfully!`, {
      description: `R${amount.toFixed(2)} sent to ${recipient}. SMS notification sent.`
    });

    // Simulate SMS to recipient
    setTimeout(() => {
      toast.info(`SMS sent to ${recipient}`, {
        description: `"You've received R${amount.toFixed(2)} via GroovePay. Transaction ID: TXN-${Date.now()}"`
      });
    }, 1000);

    return true;
  };

  return (
    <AppContext.Provider value={{
      balance,
      transactions,
      addTransaction,
      topUpWallet,
      makePayment,
      sendMoney
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}