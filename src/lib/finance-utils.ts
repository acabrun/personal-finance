import { Expense, Budget, BudgetStatus, ExpenseCategory } from './types'
import { startOfMonth, endOfMonth, isWithinInterval, format } from 'date-fns'

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export function calculateBudgetStatus(
  budget: Budget,
  expenses: Expense[]
): BudgetStatus {
  const spent = expenses
    .filter(e => e.category === budget.category)
    .reduce((sum, e) => sum + e.amount, 0)

  const percentage = budget.limit > 0 ? (spent / budget.limit) * 100 : 0

  let status: 'safe' | 'warning' | 'exceeded' = 'safe'
  if (percentage >= 100) {
    status = 'exceeded'
  } else if (percentage >= 75) {
    status = 'warning'
  }

  return {
    ...budget,
    spent,
    percentage,
    status,
  }
}

export function getMonthlyExpenses(expenses: Expense[], date: Date = new Date()): Expense[] {
  const start = startOfMonth(date)
  const end = endOfMonth(date)

  return expenses.filter(expense => {
    const expenseDate = new Date(expense.date)
    return isWithinInterval(expenseDate, { start, end })
  })
}

export function getCategoryTotals(expenses: Expense[]): Record<ExpenseCategory, number> {
  const totals: Record<string, number> = {}
  
  expenses.forEach(expense => {
    totals[expense.category] = (totals[expense.category] || 0) + expense.amount
  })

  return totals as Record<ExpenseCategory, number>
}

export function getTotalSpent(expenses: Expense[]): number {
  return expenses.reduce((sum, expense) => sum + expense.amount, 0)
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}
