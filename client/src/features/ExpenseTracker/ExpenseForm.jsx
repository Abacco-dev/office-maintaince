import { useState } from 'react';
import './ExpenseForm.css';  // Make sure the CSS file is properly imported

function ExpenseForm({ onAddExpense = () => {} }) {
  const [form, setForm] = useState({
    type: '',
    vendor: '',
    dueDate: '',
    amount: '',
    status: '',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddExpense(form);
    setForm({ type: '', vendor: '', dueDate: '', amount: '', status: '', notes: '' });
  };

  return (
    <div className="expense-form-container">
      <div className="expense-form-wrapper">
        <form onSubmit={handleSubmit} className="expense-form-card">
          <div className="expense-form-header">
            <div className="expense-form-icon">
              <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            </div>
            <h2 className="expense-form-title">Add New Expense</h2>
            <p className="expense-form-subtitle">Track your expenses with ease</p>
          </div>

          <div className="expense-form-grid">
            <div className="form-group">
              <label className="form-label">Expense Type</label>
              <input
                type="text"
                placeholder="Groceries, Internet, etc."
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Vendor</label>
              <input
                type="text"
                placeholder="Vendor Name"
                value={form.vendor}
                onChange={(e) => setForm({ ...form, vendor: e.target.value })}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Due Date</label>
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Amount</label>
              <div className="amount-wrapper">
                <span className="currency-symbol">$</span>
                <input
                  type="number"
                  placeholder="0.00"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  required
                  step="0.01"
                  min="0"
                  className="form-input amount-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Payment Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                required
                className="form-select"
              >
                <option value="">Select Status</option>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
                <option value="Overdue">Overdue</option>
              </select>
            </div>

            <div className="form-group form-group-full">
              <label className="form-label">Additional Notes</label>
              <textarea
                placeholder="Optional notes..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="form-textarea"
                rows={4}
              ></textarea>
            </div>
          </div>

          <button type="submit" className="submit-button">
            <span className="submit-button-content">
              <svg className="button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add Expense
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}

export default ExpenseForm;
