import { useState } from 'react';
import ExpenseForm from './ExpenseForm';
import { useExpenses } from '../../hooks/useExpenses';
import './ExpenseTracker.css';
import ManagerApproval from '../../ManagerApproval/ManagerApproval';

function ExpenseTracker() {
  const { expenses, addExpense } = useExpenses();
  const [bills, setBills] = useState({}); // Store uploaded bill files
  const [managerApprovalRequests, setManagerApprovalRequests] = useState([]);

  const handleBillUpload = (e, index) => {
    const file = e.target.files[0];
    setBills((prev) => ({ ...prev, [index]: file }));
  };

  const handlePayClick = (expense, index) => {
    setManagerApprovalRequests([
      ...managerApprovalRequests,
      { ...expense, index, status: 'Pending' },
    ]);
    alert('Payment request sent to Manager.');
  };

  return (
    <div className="expense-tracker-container">
      <h2 className="expense-tracker-header">Expense Tracker</h2>

      <div className="expense-tracker-form">
        <ExpenseForm onAddExpense={addExpense} />
      </div>

      <div className="expense-tracker-table">
        <table className="expense-table">
          <thead>
            <tr>
              {[
                'Type',
                'Vendor',
                'Due Date',
                'Amount',
                'Status',
                'Notes',
                'Bill',
                'Manager Approval',
                'Action',
              ].map((header) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {expenses.map((e, index) => (
              <tr key={index}>
                <td>{e.type}</td>
                <td>{e.vendor}</td>
                <td>{e.dueDate}</td>
                <td>${e.amount}</td>
                <td>{e.status}</td>
                <td>{e.notes}</td>

                {/* File Upload */}
                <td>
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={(event) => handleBillUpload(event, index)}
                    className="form-input"
                  />
                  {bills[index] && (
                    <p className="text-sm text-green-600">{bills[index].name}</p>
                  )}
                </td>

                {/* Manager Approval Status */}
                <td>Pending</td>

                {/* Action: Pay Button */}
                <td>
                  <button
                    onClick={() => handlePayClick(e, index)}
                    className="pay-button"
                  >
                    Pay
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Manager Approval Component */}
      <ManagerApproval
        requests={managerApprovalRequests}
        setRequests={setManagerApprovalRequests}
      />
    </div>
  );
}

export default ExpenseTracker;
