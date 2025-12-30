export type ExpenseCategory = 
  | 'food'
  | 'shopping'
  | 'transport'
  | 'housing'
  | 'entertainment'
  | 'health'
  | 'utilities'
  | 'other'

export interface Expense {
  id: string
  amount: number
  category: ExpenseCategory
  description: string
  date: string
}

export interface Budget {
  category: ExpenseCategory
  limit: number
}

export interface BudgetStatus extends Budget {
  spent: number
  percentage: number
  status: 'safe' | 'warning' | 'exceeded'
}
