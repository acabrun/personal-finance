import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Trash } from '@phosphor-icons/react'
import { BudgetStatus } from '@/lib/types'
import { categoryConfig } from '@/lib/categories'
import { formatCurrency } from '@/lib/finance-utils'
import { motion } from 'framer-motion'

interface BudgetCardProps {
  budgetStatus: BudgetStatus
  onDelete: (category: string) => void
}

export function BudgetCard({ budgetStatus, onDelete }: BudgetCardProps) {
  const categoryInfo = categoryConfig[budgetStatus.category]
  const Icon = categoryInfo.icon

  const statusColor = {
    safe: 'text-success',
    warning: 'text-warning',
    exceeded: 'text-destructive',
  }[budgetStatus.status]

  const progressColor = {
    safe: 'bg-success',
    warning: 'bg-warning',
    exceeded: 'bg-destructive',
  }[budgetStatus.status]

  const remaining = budgetStatus.limit - budgetStatus.spent

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
            <Icon className="w-6 h-6 text-foreground" weight="duotone" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">{categoryInfo.label}</h3>
            <p className="text-sm text-muted-foreground">
              {formatCurrency(budgetStatus.limit)} / month
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(budgetStatus.category)}
        >
          <Trash className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-2">
        <div className="flex items-baseline justify-between">
          <span className={`text-2xl font-bold tabular-nums ${statusColor}`}>
            {formatCurrency(budgetStatus.spent)}
          </span>
          <span className="text-sm text-muted-foreground">
            {remaining >= 0 ? (
              <span className="text-success">{formatCurrency(remaining)} left</span>
            ) : (
              <span className="text-destructive">{formatCurrency(Math.abs(remaining))} over</span>
            )}
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <Progress 
            value={Math.min(budgetStatus.percentage, 100)} 
            className="h-3"
            indicatorClassName={progressColor}
          />
        </motion.div>

        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">
            {budgetStatus.percentage.toFixed(0)}% used
          </span>
          {budgetStatus.status === 'warning' && (
            <span className="text-warning font-medium">Approaching limit</span>
          )}
          {budgetStatus.status === 'exceeded' && (
            <span className="text-destructive font-medium">Budget exceeded</span>
          )}
        </div>
      </div>
    </Card>
  )
}
