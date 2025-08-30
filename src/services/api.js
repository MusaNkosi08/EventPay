// src/services/api.js
const API_BASE_URL = 'http://localhost:8080/api';

export const api = {
  // Transaction endpoints
  transactions: {
    getAll: () => fetch(`${API_BASE_URL}/transactions`),
    getById: (id) => fetch(`${API_BASE_URL}/transactions/${id}`),
    getByUser: (userId) => fetch(`${API_BASE_URL}/transactions/user/${userId}`),
    getByMerchant: (merchantId) => fetch(`${API_BASE_URL}/transactions/merchant/${merchantId}`),
    create: (transactionData) => 
      fetch(`${API_BASE_URL}/transactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(transactionData),
      }),
  },
  
  // User endpoints
  users: {
    getAll: () => fetch(`${API_BASE_URL}/users`),
    create: (userData) => 
      fetch(`${API_BASE_URL}/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      }),
  },
  
  // Wallet endpoints
  wallets: {
    getByUser: (userId) => fetch(`${API_BASE_URL}/wallets/user/${userId}`),
    updateBalance: (walletId, newBalance) => 
      fetch(`${API_BASE_URL}/wallets/${walletId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ balance: newBalance }),
      }),
  }
};