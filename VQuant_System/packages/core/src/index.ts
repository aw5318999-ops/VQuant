// VQuant Core Package
// Core business logic and utilities for the VQuant Fintech Platform

import { User, Transaction, ApiResponse } from '@vquant/types';

export class VQuantCore {
  private users: Map<string, User> = new Map();
  private transactions: Map<string, Transaction> = new Map();

  /**
   * Create a new user
   */
  createUser(userData: Omit<User, 'id' | 'createdAt'>): User {
    const user: User = {
      ...userData,
      id: this.generateId(),
      createdAt: new Date(),
    };
    this.users.set(user.id, user);
    return user;
  }

  /**
   * Get user by ID
   */
  getUserById(id: string): User | undefined {
    return this.users.get(id);
  }

  /**
   * Create a new transaction
   */
  createTransaction(
    transactionData: Omit<Transaction, 'id' | 'createdAt'>,
  ): Transaction {
    const transaction: Transaction = {
      ...transactionData,
      id: this.generateId(),
      createdAt: new Date(),
    };
    this.transactions.set(transaction.id, transaction);
    return transaction;
  }

  /**
   * Get transaction by ID
   */
  getTransactionById(id: string): Transaction | undefined {
    return this.transactions.get(id);
  }

  /**
   * Generate a unique ID
   */
  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}

// Export utility functions
export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Re-export types for convenience
export type { User, Transaction, ApiResponse } from '@vquant/types';


