export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString();
};

export const formatCurrency = (amount: number): string => {
  return `₹${amount.toLocaleString()}`;
};

export const getTransactionColor = (type: string): 'success' | 'error' => {
  return type === 'Credit' ? 'success' : 'error';
};

export const getStatusColor = (status: string): 'success' | 'info' | 'warning' | 'error' | 'default' => {
  switch (status) {
    case 'Active': return 'success';
    case 'Approved': return 'info';
    case 'UnderReview': return 'warning';
    case 'Rejected': return 'error';
    default: return 'default';
  }
};

export const maskCardNumber = (cardNumber: string): string => {
  return `**** **** **** ${cardNumber.slice(-4)}`;
};