import { Card } from '@/components/ui/card'
import { Expense } from '@/lib/types'
import { categoryConfig, categoryColors } from '@/lib/categories'
import { getCategoryTotals } from '@/lib/finance-utils'
import { formatCurrency } from '@/lib/finance-utils'
import { motion } from 'framer-motion'
import { useMemo } from 'react'

interface SpendingChartProps {
  expenses: Expense[]
}

export function SpendingChart({ expenses }: SpendingChartProps) {
  const categoryTotals = useMemo(() => {
    const totals = getCategoryTotals(expenses)
    return Object.entries(totals)
      .filter(([_, amount]) => amount > 0)
      .sort(([_, a], [__, b]) => b - a)
  }, [expenses])

  const maxAmount = useMemo(() => {
    return Math.max(...categoryTotals.map(([_, amount]) => amount), 1)
  }, [categoryTotals])

  if (categoryTotals.length === 0) {
    return (
      <Card className="p-6">
        <h2 className="text-2xl font-semibold mb-6">Spending by Category</h2>
        <div className="text-center py-12">
          <p className="text-muted-foreground">No spending data to display</p>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-semibold mb-6">Spending by Category</h2>
      <div className="space-y-4">
        {categoryTotals.map(([category, amount], index) => {
          const config = categoryConfig[category as keyof typeof categoryConfig]
          const Icon = config.icon
          const percentage = (amount / maxAmount) * 100
          const color = categoryColors[category as keyof typeof categoryColors]

          return (
            <div key={category} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className="w-5 h-5" weight="duotone" />
                  <span className="font-medium">{config.label}</span>
                </div>
                <span className="font-semibold tabular-nums">
                  {formatCurrency(amount)}
                </span>
              </div>
              <motion.div
                className="h-8 rounded-lg relative overflow-hidden bg-secondary"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <motion.div
                  className="h-full rounded-lg"
                  style={{ backgroundColor: color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 0.6, delay: index * 0.05, ease: 'easeOut' }}
                />
              </motion.div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
