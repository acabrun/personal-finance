import { useKV } from '@github/spark/hooks'
import { Button } from '@/components/ui/button'
import { Plus, Wallet } from '@phosphor-icons/react'
import { Expense, Budget } from '@/lib/types'
import { ExpenseDialog } from '@/components/ExpenseDialog'
import { ExpenseList } from '@/components/ExpenseList'
import { BudgetDialog } from '@/components/BudgetDialog'
import { BudgetCard } from '@/components/BudgetCard'
import { SpendingChart } from '@/components/SpendingChart'
import { SummaryCards } from '@/components/SummaryCards'
import { getMonthlyExpenses, calculateBudgetStatus, getTotalSpent } from '@/lib/finance-utils'
import { Toaster, toast } from 'sonner'
import { useMemo } from 'react'

function App() {
  const [expenses, setExpenses] = useKV<Expense[]>('expenses', [])
  const [budgets, setBudgets] = useKV<Budget[]>('budgets', [])

  const safeExpenses = expenses || []
  const safeBudgets = budgets || []

  const monthlyExpenses = useMemo(() => getMonthlyExpenses(safeExpenses), [safeExpenses])
  const totalSpent = useMemo(() => getTotalSpent(monthlyExpenses), [monthlyExpenses])
  const totalBudget = useMemo(() => safeBudgets.reduce((sum, b) => sum + b.limit, 0), [safeBudgets])

  const budgetStatuses = useMemo(
    () => safeBudgets.map(budget => calculateBudgetStatus(budget, monthlyExpenses)),
    [safeBudgets, monthlyExpenses]
  )

  const handleAddExpense = (expense: Expense) => {
    setExpenses(currentExpenses => [...(currentExpenses || []), expense])
    toast.success('Expense added successfully')
  }

  const handleUpdateExpense = (updatedExpense: Expense) => {
    setExpenses(currentExpenses =>
      (currentExpenses || []).map(e => e.id === updatedExpense.id ? updatedExpense : e)
    )
    toast.success('Expense updated')
  }

  const handleDeleteExpense = (id: string) => {
    setExpenses(currentExpenses => (currentExpenses || []).filter(e => e.id !== id))
    toast.success('Expense deleted')
  }

  const handleAddBudget = (budget: Budget) => {
    setBudgets(currentBudgets => [...(currentBudgets || []), budget])
    toast.success('Budget set successfully')
  }

  const handleDeleteBudget = (category: string) => {
    setBudgets(currentBudgets => (currentBudgets || []).filter(b => b.category !== category))
    toast.success('Budget removed')
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" />
      
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 sm:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                <Wallet className="w-7 h-7 text-primary-foreground" weight="duotone" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Finance Tracker</h1>
                <p className="text-sm text-muted-foreground">Track expenses and manage budgets</p>
              </div>
            </div>
            <ExpenseDialog
              onSave={handleAddExpense}
              trigger={
                <Button size="lg" className="gap-2">
                  <Plus className="w-5 h-5" weight="bold" />
                  Add Expense
                </Button>
              }
            />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-8 py-8">
        <div className="space-y-8">
          <SummaryCards
            totalSpent={totalSpent}
            totalBudget={totalBudget}
            expenseCount={monthlyExpenses.length}
          />

          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">Budgets</h2>
              <BudgetDialog
                onSave={handleAddBudget}
                existingBudgets={safeBudgets}
                trigger={
                  <Button variant="outline" className="gap-2">
                    <Plus className="w-4 h-4" />
                    Set Budget
                  </Button>
                }
              />
            </div>
            {budgetStatuses.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-border rounded-xl">
                <p className="text-muted-foreground text-lg mb-2">No budgets set</p>
                <p className="text-sm text-muted-foreground">
                  Set budgets to track your spending limits
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {budgetStatuses.map(status => (
                  <BudgetCard
                    key={status.category}
                    budgetStatus={status}
                    onDelete={handleDeleteBudget}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SpendingChart expenses={monthlyExpenses} />
            
            <div>
              <h2 className="text-2xl font-semibold mb-6">Recent Expenses</h2>
              <ExpenseList
                expenses={monthlyExpenses}
                onUpdate={handleUpdateExpense}
                onDelete={handleDeleteExpense}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App