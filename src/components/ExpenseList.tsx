import { ScrollArea } from '@/components/ui/scroll-area'
import { Expense } from '@/lib/types'
import { ExpenseItem } from './ExpenseItem'

interface ExpenseListProps {
  expenses: Expense[]
  onUpdate: (expense: Expense) => void
  onDelete: (id: string) => void
}

export function ExpenseList({ expenses, onUpdate, onDelete }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">No expenses yet</p>
        <p className="text-sm text-muted-foreground mt-2">
          Add your first expense to start tracking your spending
        </p>
      </div>
    )
  }

  const sortedExpenses = [...expenses].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return (
    <ScrollArea className="h-[500px] pr-4">
      <div className="space-y-3">
        {sortedExpenses.map(expense => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        ))}
      </div>
    </ScrollArea>
  )
}
