import { useState } from 'react';

function VendorForm({ onAddVendor }) {
  const [form, setForm] = useState({
    name: '',
    contact: '',
    service: '',
    performance: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddVendor(form);
    setForm({ name: '', contact: '', service: '', performance: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="vendor-form">
      <input type="text" placeholder="Vendor Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
      <input type="text" placeholder="Contact Info" value={form.contact} onChange={e => setForm({...form, contact: e.target.value})} required />
      <input type="text" placeholder="Service Provided" value={form.service} onChange={e => setForm({...form, service: e.target.value})} required />
      <textarea placeholder="Performance Notes" value={form.performance} onChange={e => setForm({...form, performance: e.target.value})}></textarea>

      <button type="submit">Add Vendor</button>
    </form>
  );
}

export default VendorForm;
