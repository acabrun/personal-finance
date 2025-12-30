import { Card } from '@/components/ui/card'
import { Wallet, TrendUp, TrendDown } from '@phosphor-icons/react'
import { formatCurrency } from '@/lib/finance-utils'
import { motion } from 'framer-motion'

interface SummaryCardsProps {
  totalSpent: number
  totalBudget: number
  expenseCount: number
}

export function SummaryCards({ totalSpent, totalBudget, expenseCount }: SummaryCardsProps) {
  const remaining = totalBudget - totalSpent
  const hasExceeded = remaining < 0

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Wallet className="w-5 h-5 text-primary" weight="duotone" />
            </div>
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              Total Spent
            </span>
          </div>
          <p className="text-3xl font-bold tabular-nums">{formatCurrency(totalSpent)}</p>
          <p className="text-xs text-muted-foreground mt-1">
            {expenseCount} {expenseCount === 1 ? 'expense' : 'expenses'} this month
          </p>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              hasExceeded ? 'bg-destructive/10' : 'bg-success/10'
            }`}>
              {hasExceeded ? (
                <TrendDown className="w-5 h-5 text-destructive" weight="duotone" />
              ) : (
                <TrendUp className="w-5 h-5 text-success" weight="duotone" />
              )}
            </div>
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              Remaining
            </span>
          </div>
          <p className={`text-3xl font-bold tabular-nums ${
            hasExceeded ? 'text-destructive' : 'text-success'
          }`}>
            {formatCurrency(Math.abs(remaining))}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {hasExceeded ? 'Over budget' : 'Left to spend'}
          </p>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <Wallet className="w-5 h-5 text-accent" weight="duotone" />
            </div>
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              Total Budget
            </span>
          </div>
          <p className="text-3xl font-bold tabular-nums">{formatCurrency(totalBudget)}</p>
          <p className="text-xs text-muted-foreground mt-1">
            {totalBudget > 0 ? `${((totalSpent / totalBudget) * 100).toFixed(0)}% used` : 'No budgets set'}
          </p>
        </Card>
      </motion.div>
    </div>
  )
}
