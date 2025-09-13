import { useState } from 'react';

function ManagerApproval({ expense, index }) {
  const [approvalStatus, setApprovalStatus] = useState('Pending');

  const handleApproval = (status) => {
    setApprovalStatus(status);
    // Ideally, send approval status to server or global state
  };

  return (
    <div className="flex flex-col space-y-1">
      <p className={`text-sm font-semibold ${
        approvalStatus === 'Approved' ? 'text-green-600' :
        approvalStatus === 'Rejected' ? 'text-red-600' :
        'text-yellow-600'
      }`}>
        {approvalStatus}
      </p>
      
      <div className="flex space-x-2">
        <button
          onClick={() => handleApproval('Approved')}
          className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
        >
          Approve
        </button>
        <button
          onClick={() => handleApproval('Rejected')}
          className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
        >
          Reject
        </button>
      </div>
    </div>
  );
}

export default ManagerApproval;
