// src/components/TransactionForm.jsx
import { useState } from 'react';
import { api } from '../services/api';

const TransactionForm = () => {
  const [formData, setFormData] = useState({
    amount: '',
    description: '',
    eventCode: '',
    fromUserId: '',
    toUserId: '',
    merchantId: '',
    type: 'TRANSFER' // or 'PAYMENT'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.transactions.create(formData);
      if (response.ok) {
        const newTransaction = await response.json();
        console.log('Transaction created:', newTransaction);
        alert('Transaction created successfully!');
        // Reset form or redirect
      } else {
        console.error('Failed to create transaction');
      }
    } catch (error) {
      console.error('Error creating transaction:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="number"
        name="amount"
        placeholder="Amount"
        value={formData.amount}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="eventCode"
        placeholder="Event Code"
        value={formData.eventCode}
        onChange={handleChange}
      />
      <input
        type="number"
        name="fromUserId"
        placeholder="From User ID"
        value={formData.fromUserId}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="toUserId"
        placeholder="To User ID"
        value={formData.toUserId}
        onChange={handleChange}
      />
      <input
        type="number"
        name="merchantId"
        placeholder="Merchant ID"
        value={formData.merchantId}
        onChange={handleChange}
      />
      <select name="type" value={formData.type} onChange={handleChange}>
        <option value="TRANSFER">Transfer</option>
        <option value="PAYMENT">Payment</option>
      </select>
      <button type="submit">Create Transaction</button>
    </form>
  );
};

export default TransactionForm;