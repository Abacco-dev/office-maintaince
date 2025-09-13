import { useState } from 'react';
import Table from '../../components/Table';
import SubscriptionForm from './SubscriptionForm';

function SubscriptionManager() {
  const [subscriptions, setSubscriptions] = useState([]);

  const addSubscription = (sub) => {
    setSubscriptions(prev => [...prev, sub]);
  };

  return (
    <div>
      <h2>Subscription Manager</h2>
      <SubscriptionForm onAddSubscription={addSubscription} />
      <Table
        headers={['Service Name', 'Vendor', 'Renewal Date', 'Amount', 'Notes']}
        data={subscriptions.map(s => [s.serviceName, s.vendor, s.renewalDate, s.amount, s.notes])}
      />
    </div>
  );
}

export default SubscriptionManager;
