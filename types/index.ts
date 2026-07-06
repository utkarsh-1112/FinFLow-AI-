// User Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  phone?: string;
  dateOfBirth?: string;
  address?: Address;
  kycStatus: 'pending' | 'verified' | 'rejected';
  twoFactorEnabled: boolean;
  createdAt: string;
  lastLogin: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
}

// Wallet Types
export interface Wallet {
  id: string;
  userId: string;
  balance: number;
  currency: string;
  type: 'main' | 'savings' | 'investment';
  status: 'active' | 'frozen' | 'closed';
  accountNumber: string;
  createdAt: string;
}

export interface Card {
  id: string;
  walletId: string;
  type: 'virtual' | 'physical';
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  status: 'active' | 'frozen' | 'expired';
  limit: number;
  spent: number;
  cardHolder: string;
  network: 'visa' | 'mastercard';
}

// Transaction Types
export interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  category: TransactionCategory;
  amount: number;
  currency: string;
  description: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  fromAccount?: string;
  toAccount?: string;
  recipientName?: string;
  senderName?: string;
  reference: string;
  createdAt: string;
  completedAt?: string;
  metadata?: Record<string, unknown>;
}

export type TransactionCategory = 
  | 'transfer'
  | 'payment'
  | 'deposit'
  | 'withdrawal'
  | 'subscription'
  | 'shopping'
  | 'food'
  | 'transport'
  | 'entertainment'
  | 'utilities'
  | 'salary'
  | 'refund'
  | 'investment'
  | 'other';

// Beneficiary Types
export interface Beneficiary {
  id: string;
  userId: string;
  name: string;
  email?: string;
  phone?: string;
  accountNumber: string;
  bankName: string;
  bankCode: string;
  avatar?: string;
  isFavorite: boolean;
  lastTransferAt?: string;
  createdAt: string;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: 'transaction' | 'security' | 'promotion' | 'system' | 'fraud';
  title: string;
  message: string;
  isRead: boolean;
  priority: 'low' | 'medium' | 'high' | 'critical';
  actionUrl?: string;
  createdAt: string;
}

// Security Types
export interface Device {
  id: string;
  userId: string;
  name: string;
  type: 'mobile' | 'desktop' | 'tablet';
  browser?: string;
  os: string;
  ipAddress: string;
  location?: string;
  isTrusted: boolean;
  isCurrentDevice: boolean;
  lastActiveAt: string;
  createdAt: string;
}

export interface LoginActivity {
  id: string;
  userId: string;
  deviceId: string;
  ipAddress: string;
  location?: string;
  status: 'success' | 'failed' | 'blocked';
  failReason?: string;
  createdAt: string;
}

// Analytics Types
export interface SpendingCategory {
  category: TransactionCategory;
  amount: number;
  percentage: number;
  trend: 'up' | 'down' | 'stable';
}

export interface MonthlyStats {
  month: string;
  income: number;
  expenses: number;
  savings: number;
}

// Admin Types
export interface AdminUser extends User {
  role: 'admin' | 'super_admin' | 'analyst';
  permissions: string[];
}

export interface FraudAlert {
  id: string;
  transactionId: string;
  userId: string;
  type: 'suspicious_amount' | 'unusual_location' | 'rapid_transactions' | 'blacklisted_recipient' | 'device_change';
  riskScore: number;
  status: 'pending' | 'investigating' | 'resolved' | 'false_positive';
  description: string;
  createdAt: string;
  resolvedAt?: string;
  resolvedBy?: string;
}

export interface PlatformStats {
  totalUsers: number;
  activeUsers: number;
  totalTransactions: number;
  totalVolume: number;
  pendingKyc: number;
  fraudAlerts: number;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  pagination?: Pagination;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// Form Types
export interface LoginFormData {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface SignupFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export interface TransferFormData {
  amount: number;
  recipientAccount: string;
  recipientName: string;
  description?: string;
  scheduleDate?: string;
  pin: string;
}
