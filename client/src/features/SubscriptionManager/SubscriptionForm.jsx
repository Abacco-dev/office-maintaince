import { useState } from 'react';

function SubscriptionForm({ onAddSubscription }) {
  const [form, setForm] = useState({
    serviceName: '',
    vendor: '',
    renewalDate: '',
    amount: '',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddSubscription(form);
    setForm({ serviceName: '', vendor: '', renewalDate: '', amount: '', notes: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="subscription-form">
      <input type="text" placeholder="Service Name" value={form.serviceName} onChange={e => setForm({...form, serviceName: e.target.value})} required />
      <input type="text" placeholder="Vendor" value={form.vendor} onChange={e => setForm({...form, vendor: e.target.value})} required />
      <input type="date" value={form.renewalDate} onChange={e => setForm({...form, renewalDate: e.target.value})} required />
      <input type="number" placeholder="Amount" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} required />
      <textarea placeholder="Notes" value={form.notes} onChange={e => setForm({...form, notes: e.target.value})}></textarea>

      <button type="submit">Add Subscription</button>
    </form>
  );
}

export default SubscriptionForm;
