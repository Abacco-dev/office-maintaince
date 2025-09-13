import { useState } from 'react';

export function useExpenses() {
  const [expenses, setExpenses] = useState([]);
  const [approvalRequests, setApprovalRequests] = useState([]);

  const addExpense = (expense) => {
    setExpenses([...expenses, { ...expense, status: 'Pending' }]);
  };

  const requestManagerApproval = (expense, index) => {
    setApprovalRequests([...approvalRequests, { ...expense, index, approvalStatus: 'Pending' }]);
  };

  const updateApprovalStatus = (requestIndex, status) => {
    setApprovalRequests(prev =>
      prev.map((req, i) => i === requestIndex ? { ...req, approvalStatus: status } : req)
    );

    if (status === 'Approved') {
      setExpenses(prev =>
        prev.map((e, i) => i === approvalRequests[requestIndex].index ? { ...e, status: 'Paid' } : e)
      );
    }
  };

  return { expenses, addExpense, approvalRequests, requestManagerApproval, updateApprovalStatus };
}
