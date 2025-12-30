import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PencilSimple, Trash } from '@phosphor-icons/react'
import { Expense } from '@/lib/types'
import { categoryConfig } from '@/lib/categories'
import { formatCurrency } from '@/lib/finance-utils'
import { format } from 'date-fns'
import { ExpenseDialog } from './ExpenseDialog'

interface ExpenseItemProps {
  expense: Expense
  onUpdate: (expense: Expense) => void
  onDelete: (id: string) => void
}

export function ExpenseItem({ expense, onUpdate, onDelete }: ExpenseItemProps) {
  const categoryInfo = categoryConfig[expense.category]
  const Icon = categoryInfo.icon

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
            <Icon className="w-5 h-5 text-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="outline" className="text-xs">
                {categoryInfo.label}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {format(new Date(expense.date), 'MMM d, yyyy')}
              </span>
            </div>
            {expense.description && (
              <p className="text-sm text-foreground truncate">
                {expense.description}
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold tabular-nums">
            {formatCurrency(expense.amount)}
          </span>
          <ExpenseDialog
            expense={expense}
            onSave={onUpdate}
            trigger={
              <Button variant="ghost" size="icon" className="flex-shrink-0">
                <PencilSimple className="w-4 h-4" />
              </Button>
            }
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(expense.id)}
            className="flex-shrink-0"
          >
            <Trash className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
