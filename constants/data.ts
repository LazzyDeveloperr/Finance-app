export const accounts = [
  { id: '1', name: 'Main Account', number: '9876', balance: 12456.80, icon: '🏦', color: '#6C5CE7' },
  { id: '2', name: 'Savings Account', number: '5521', balance: 8750.00, icon: '💰', color: '#00C896' },
  { id: '3', name: 'Credit Card', number: '7671', balance: -2471.00, icon: '💳', color: '#FF4757' },
];

export const transactions = [
  { id: '1', name: 'Salary', category: 'Income', amount: 4250.00, date: 'Today', time: '9:00 AM', icon: '💼', type: 'income' },
  { id: '2', name: 'Amazon', category: 'Shopping', amount: -89.90, date: 'Today', time: '10:30 AM', icon: '🛒', type: 'expense' },
  { id: '3', name: 'Starbucks', category: 'Food & Drinks', amount: -5.45, date: 'Today', time: '11:15 AM', icon: '☕', type: 'expense' },
  { id: '4', name: 'Freelance Work', category: 'Income', amount: 850.00, date: 'Yesterday', time: '2:30 PM', icon: '💻', type: 'income' },
  { id: '5', name: 'Uber', category: 'Transport', amount: -18.75, date: 'Yesterday', time: '6:45 PM', icon: '🚗', type: 'expense' },
  { id: '6', name: 'Netflix', category: 'Entertainment', amount: -15.99, date: 'Yesterday', time: '9:10 PM', icon: '🎬', type: 'expense' },
  { id: '7', name: 'Electricity Bill', category: 'Bills & Utilities', amount: -120.00, date: '20 May 2024', time: '8:30 AM', icon: '⚡', type: 'expense' },
  { id: '8', name: 'Groceries', category: 'Shopping', amount: -65.30, date: '20 May 2024', time: '11:00 AM', icon: '🛍️', type: 'expense' },
];

export const cardTransactions = [
  { id: '1', name: 'Amazon', category: 'Shopping', amount: -89.90, date: 'Today', icon: '🛒' },
  { id: '2', name: 'Starbucks', category: 'Food & Drinks', amount: -5.45, date: 'Today', icon: '☕' },
  { id: '3', name: 'Uber', category: 'Transport', amount: -18.75, date: 'Yesterday', icon: '🚗' },
  { id: '4', name: 'Netflix', category: 'Entertainment', amount: -15.99, date: '20 May', icon: '🎬' },
];

export const spendingCategories = [
  { name: 'Shopping', amount: 1520, percentage: 39, color: '#6C5CE7' },
  { name: 'Food & Drinks', amount: 860.40, percentage: 22, color: '#00C896' },
  { name: 'Transport', amount: 620.30, percentage: 16, color: '#FFC107' },
  { name: 'Entertainment', amount: 450.20, percentage: 12, color: '#FF4757' },
  { name: 'Bills & Utilities', amount: 246.70, percentage: 6, color: '#00D4FF' },
  { name: 'Others', amount: 200.00, percentage: 5, color: '#A29BFE' },
];

export const investments = [
  { id: '1', name: 'Apple Inc.', symbol: 'AAPL', exchange: 'NASDAQ', value: 3520.50, change: 5.59, shares: 18, avgPrice: 150.25, marketValue: 3291.48, totalReturn: 587.88, returnPct: 21.74, price: 182.86, priceChange: 3.34, priceChangePct: 1.86, color: '#A8B2CC', logo: '🍎' },
  { id: '2', name: 'Tesla Inc.', symbol: 'TSLA', exchange: 'NASDAQ', value: 2450.30, change: 8.24, shares: 14, avgPrice: 120.00, marketValue: 2455.02, totalReturn: 294.52, returnPct: 13.63, price: 175.43, priceChange: 5.47, priceChangePct: 3.21, color: '#FF4757', logo: '🚗' },
  { id: '3', name: 'Amazon.com', symbol: 'AMZN', exchange: 'NASDAQ', value: 3230.40, change: 3.12, shares: 22, avgPrice: 140.00, marketValue: 3791.70, totalReturn: 661.70, returnPct: 21.51, price: 172.35, priceChange: 3.57, priceChangePct: 2.12, color: '#FFC107', logo: '📦' },
  { id: '4', name: 'Microsoft', symbol: 'MSFT', exchange: 'NASDAQ', value: 2850.25, change: 7.10, shares: 10, avgPrice: 350.00, marketValue: 4207.80, totalReturn: 707.80, returnPct: 20.22, price: 420.78, priceChange: 8.03, priceChangePct: 1.95, color: '#00C896', logo: '🪟' },
  { id: '5', name: 'Google (Alphabet)', symbol: 'GOOGL', exchange: 'NASDAQ', value: 3629.00, change: 4.35, shares: 25, avgPrice: 155.00, marketValue: 4122.50, totalReturn: 747.50, returnPct: 22.18, price: 164.90, priceChange: 1.98, priceChangePct: 1.21, color: '#6C5CE7', logo: '🔍' },
  { id: '6', name: 'NVIDIA', symbol: 'NVDA', exchange: 'NASDAQ', value: 924.79, change: 4.32, shares: 5, avgPrice: 600.00, marketValue: 4623.95, totalReturn: 623.95, returnPct: 15.60, price: 924.79, priceChange: 38.31, priceChangePct: 4.32, color: '#00D4FF', logo: '💻' },
];

export const contacts = [
  { id: '1', name: 'Daniel', initials: 'DJ', number: '2345', color: '#6C5CE7' },
  { id: '2', name: 'Sophia', initials: 'SC', number: '6789', color: '#FF4757' },
  { id: '3', name: 'Michael', initials: 'MB', number: '4321', color: '#00C896' },
  { id: '4', name: 'Emma', initials: 'EW', number: '8099', color: '#FFC107' },
];

export const bankAccounts = [
  { id: '1', name: 'Daniel Johnson', number: '2345', bank: 'Chase Bank', color: '#6C5CE7' },
  { id: '2', name: 'Sophia Clark', number: '6789', bank: 'Bank of America', color: '#FF4757' },
  { id: '3', name: 'Michael Brown', number: '4321', bank: 'Wells Fargo', color: '#00C896' },
  { id: '4', name: 'Emma Wilson', number: '8199', bank: 'Citi Bank', color: '#FFC107' },
];

export const budgetCategories = [
  { name: 'Shopping', spent: 1520, total: 2000, color: '#6C5CE7' },
  { name: 'Food & Drinks', spent: 860, total: 1000, color: '#00C896' },
  { name: 'Transport', spent: 620, total: 800, color: '#FFC107' },
  { name: 'Entertainment', spent: 450, total: 600, color: '#FF4757' },
];

export const barChartData = [
  { label: '1-7', value: 320 },
  { label: '8-14', value: 480 },
  { label: '15-21', value: 620 },
  { label: '22-28', value: 820 },
  { label: '29-31', value: 420 },
];

export const lineChartData = [120, 145, 132, 168, 155, 178, 165, 190, 182, 175, 188, 182];

export const portfolioChartData = [14200, 14800, 14400, 15200, 14900, 15500, 15200, 15800, 15600, 15680];
