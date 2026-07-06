import { configureStore, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { User, Notification, Transaction } from '@/types';
import { currentUser, notifications as mockNotifications } from '@/lib/mock-data';

// Auth Slice
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const initialAuthState: AuthState = {
  user: currentUser,
  isAuthenticated: true,
  isLoading: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState: initialAuthState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

// Notifications Slice
interface NotificationsState {
  items: Notification[];
  unreadCount: number;
}

const initialNotificationsState: NotificationsState = {
  items: mockNotifications,
  unreadCount: mockNotifications.filter(n => !n.isRead).length,
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: initialNotificationsState,
  reducers: {
    markAsRead: (state, action: PayloadAction<string>) => {
      const notification = state.items.find(n => n.id === action.payload);
      if (notification && !notification.isRead) {
        notification.isRead = true;
        state.unreadCount -= 1;
      }
    },
    markAllAsRead: (state) => {
      state.items.forEach(n => {
        n.isRead = true;
      });
      state.unreadCount = 0;
    },
    addNotification: (state, action: PayloadAction<Notification>) => {
      state.items.unshift(action.payload);
      if (!action.payload.isRead) {
        state.unreadCount += 1;
      }
    },
  },
});

// UI Slice
interface UIState {
  sidebarOpen: boolean;
  theme: 'light' | 'dark' | 'system';
  isMobile: boolean;
}

const initialUIState: UIState = {
  sidebarOpen: true,
  theme: 'system',
  isMobile: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState: initialUIState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark' | 'system'>) => {
      state.theme = action.payload;
    },
    setIsMobile: (state, action: PayloadAction<boolean>) => {
      state.isMobile = action.payload;
    },
  },
});

// Transactions Slice
interface TransactionsState {
  recentTransactions: Transaction[];
  isLoading: boolean;
}

const initialTransactionsState: TransactionsState = {
  recentTransactions: [],
  isLoading: false,
};

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState: initialTransactionsState,
  reducers: {
    setRecentTransactions: (state, action: PayloadAction<Transaction[]>) => {
      state.recentTransactions = action.payload;
    },
    setTransactionsLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

// Configure Store
export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    notifications: notificationsSlice.reducer,
    ui: uiSlice.reducer,
    transactions: transactionsSlice.reducer,
  },
});

// Export actions
export const { setUser, setLoading, logout } = authSlice.actions;
export const { markAsRead, markAllAsRead, addNotification } = notificationsSlice.actions;
export const { toggleSidebar, setSidebarOpen, setTheme, setIsMobile } = uiSlice.actions;
export const { setRecentTransactions, setTransactionsLoading } = transactionsSlice.actions;

// Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
