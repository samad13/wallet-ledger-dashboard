import { create } from 'zustand'

export interface Transaction {
  id: string
  date: string
  remark: string
  amount: number
  currency: string
  type: 'Credit' | 'Debit'
}

export interface DashboardSummary {
  totalBalance: number
  totalCredits: number
  totalDebits: number
  transactionCount: number
  balanceChange: number
  creditsChange: number
  debitsChange: number
  transactionChange: number
}

interface DashboardState {
  // Data
  summary: DashboardSummary
  transactions: Transaction[]
  filteredTransactions: Transaction[]
  
  // UI State
  activeTab: 'Overview' | 'Transactions'
  sortField: keyof Transaction | null
  sortDirection: 'asc' | 'desc'
  searchQuery: string
  isLoading: boolean
  error: string | null

  // New UI state
  isSidebarOpen: boolean
  showShareModal: boolean
  showUserMenu: boolean
  showMoreOptions: boolean
  selectedCard: string | null
  
  // Actions
  setActiveTab: (tab: 'Overview' | 'Transactions') => void
  setSorting: (field: keyof Transaction) => void
  setSearchQuery: (query: string) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  initializeData: () => Promise<void>
  filterTransactions: () => void

  // New actions
  toggleSidebar: () => void
  setShareModal: (open: boolean) => void
  setUserMenu: (open: boolean) => void
  setMoreOptions: (open: boolean) => void
  setSelectedCard: (cardId: string | null) => void
  addTransaction: () => void
  exportData: (format: 'csv' | 'pdf') => void
}

// Sample transaction data with validation
const createSampleTransactions = (): Transaction[] => {
  const baseTransactions = [
    { id: '1', date: '2023-10-01', remark: 'Salary', amount: 3000, currency: 'USD', type: 'Credit' as const },
    { id: '2', date: '2023-10-02', remark: 'Groceries', amount: -150, currency: 'USD', type: 'Debit' as const },
    { id: '3', date: '2023-10-03', remark: 'Gym Membership', amount: -50, currency: 'USD', type: 'Debit' as const },
    { id: '4', date: '2023-10-04', remark: 'Dinner', amount: -40, currency: 'USD', type: 'Debit' as const },
    { id: '5', date: '2023-10-05', remark: 'Movie Tickets', amount: -30, currency: 'USD', type: 'Debit' as const },
    { id: '6', date: '2023-10-06', remark: 'Rent', amount: -1200, currency: 'USD', type: 'Debit' as const },
    { id: '7', date: '2023-10-07', remark: 'Utilities', amount: -100, currency: 'USD', type: 'Debit' as const },
    { id: '8', date: '2023-10-08', remark: 'Car Payment', amount: -400, currency: 'USD', type: 'Debit' as const },
    { id: '9', date: '2023-10-09', remark: 'Insurance', amount: -200, currency: 'USD', type: 'Debit' as const },
  ]
  
  // Validate and sanitize data
  return baseTransactions.filter(transaction => {
    return transaction.id && 
           transaction.date && 
           transaction.remark && 
           typeof transaction.amount === 'number' && 
           transaction.currency && 
           (transaction.type === 'Credit' || transaction.type === 'Debit')
  })
}

const calculateSummary = (transactions: Transaction[]): DashboardSummary => {
  const credits = transactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0)
  const debits = Math.abs(transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + t.amount, 0))
  
  return {
    totalBalance: credits - debits,
    totalCredits: credits,
    totalDebits: debits,
    transactionCount: transactions.length,
    balanceChange: 5,
    creditsChange: 3,
    debitsChange: -2,
    transactionChange: 10,
  }
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  // Initial state
  summary: {
    totalBalance: 0,
    totalCredits: 0,
    totalDebits: 0,
    transactionCount: 0,
    balanceChange: 0,
    creditsChange: 0,
    debitsChange: 0,
    transactionChange: 0,
  },
  transactions: [],
  filteredTransactions: [],
  activeTab: 'Overview',
  sortField: null,
  sortDirection: 'asc',
  searchQuery: '',
  isLoading: true,
  error: null,

  // Add initial values for new state
  isSidebarOpen: false,
  showShareModal: false,
  showUserMenu: false,
  showMoreOptions: false,
  selectedCard: null,
  
  // Actions
  setActiveTab: (tab) => set({ activeTab: tab }),
  
  setSorting: (field) => {
    const { sortField, sortDirection, filteredTransactions } = get()
    const newDirection = sortField === field && sortDirection === 'asc' ? 'desc' : 'asc'
    
    try {
      const sortedTransactions = [...filteredTransactions].sort((a, b) => {
        const aValue = a[field]
        const bValue = b[field]
        
        if (field === 'date') {
          const dateA = new Date(aValue as string).getTime()
          const dateB = new Date(bValue as string).getTime()
          return newDirection === 'asc' ? dateA - dateB : dateB - dateA
        }
        
        if (typeof aValue === 'string' && typeof bValue === 'string') {
          return newDirection === 'asc' 
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue)
        }
        
        if (typeof aValue === 'number' && typeof bValue === 'number') {
          return newDirection === 'asc' ? aValue - bValue : bValue - aValue
        }
        
        return 0
      })
      
      set({
        sortField: field,
        sortDirection: newDirection,
        filteredTransactions: sortedTransactions,
      })
    } catch (error) {
      set({ error: 'Failed to sort transactions' })
    }
  },
  
  setSearchQuery: (query) => {
    set({ searchQuery: query })
    get().filterTransactions()
  },
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setError: (error) => set({ error }),
  
  initializeData: async () => {
    set({ isLoading: true, error: null })
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const transactions = createSampleTransactions()
      const summary = calculateSummary(transactions)
      
      set({
        transactions,
        filteredTransactions: transactions,
        summary,
        isLoading: false,
      })
    } catch (error) {
      set({
        error: 'Failed to load dashboard data',
        isLoading: false,
      })
    }
  },
  
  filterTransactions: () => {
    const { transactions, searchQuery, sortField, sortDirection } = get()
    
    try {
      let filtered = transactions.filter(transaction => {
        if (!searchQuery) return true
        
        const query = searchQuery.toLowerCase()
        return (
          transaction.remark.toLowerCase().includes(query) ||
          transaction.type.toLowerCase().includes(query) ||
          transaction.currency.toLowerCase().includes(query) ||
          transaction.amount.toString().includes(query) ||
          transaction.date.includes(query)
        )
      })
      
      // Reapply sorting if active
      if (sortField) {
        filtered = filtered.sort((a, b) => {
          const aValue = a[sortField]
          const bValue = b[sortField]
          
          if (sortField === 'date') {
            const dateA = new Date(aValue as string).getTime()
            const dateB = new Date(bValue as string).getTime()
            return sortDirection === 'asc' ? dateA - dateB : dateB - dateA
          }
          
          if (typeof aValue === 'string' && typeof bValue === 'string') {
            return sortDirection === 'asc' 
              ? aValue.localeCompare(bValue)
              : bValue.localeCompare(aValue)
          }
          
          if (typeof aValue === 'number' && typeof bValue === 'number') {
            return sortDirection === 'asc' ? aValue - bValue : bValue - aValue
          }
          
          return 0
        })
      }
      
      set({ filteredTransactions: filtered })
    } catch (error) {
      set({ error: 'Failed to filter transactions' })
    }
  },

  // Add to the store implementation
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  setShareModal: (open) => set({ showShareModal: open }),
  setUserMenu: (open) => set({ showUserMenu: open }),
  setMoreOptions: (open) => set({ showMoreOptions: open }),
  setSelectedCard: (cardId) => set({ selectedCard: cardId }),

  addTransaction: () => {
    // Simulate adding a new transaction
    const { transactions } = get()
    const newTransaction: Transaction = {
      id: `new-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      remark: 'New Transaction',
      amount: 0,
      currency: 'USD',
      type: 'Credit' as const
    }
    
    const updatedTransactions = [newTransaction, ...transactions]
    const newSummary = calculateSummary(updatedTransactions)
    
    set({
      transactions: updatedTransactions,
      filteredTransactions: updatedTransactions,
      summary: newSummary
    })
    
    get().filterTransactions()
  },

  exportData: (format) => {
    const { filteredTransactions } = get()
    
    if (format === 'csv') {
      const csvContent = [
        'Date,Remark,Amount,Currency,Type',
        ...filteredTransactions.map(t => 
          `${t.date},${t.remark},${t.amount},${t.currency},${t.type}`
        )
      ].join('\n')
      
      const blob = new Blob([csvContent], { type: 'text/csv' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'transactions.csv'
      a.click()
      URL.revokeObjectURL(url)
    }
    
    // PDF export would require a library like jsPDF
    console.log(`Exporting ${filteredTransactions.length} transactions as ${format}`)
  },
}))
