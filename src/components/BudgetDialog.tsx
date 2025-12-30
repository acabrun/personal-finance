import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useState } from 'react'
import { Budget, ExpenseCategory } from '@/lib/types'
import { categoryConfig } from '@/lib/categories'

interface BudgetDialogProps {
  onSave: (budget: Budget) => void
  existingBudgets: Budget[]
  trigger: React.ReactNode
}

export function BudgetDialog({ onSave, existingBudgets, trigger }: BudgetDialogProps) {
  const [open, setOpen] = useState(false)
  const [category, setCategory] = useState<ExpenseCategory>('food')
  const [limit, setLimit] = useState('')

  const availableCategories = Object.keys(categoryConfig).filter(
    cat => !existingBudgets.some(b => b.category === cat)
  ) as ExpenseCategory[]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const parsedLimit = parseFloat(limit)
    if (isNaN(parsedLimit) || parsedLimit <= 0) return

    const newBudget: Budget = {
      category,
      limit: parsedLimit,
    }

    onSave(newBudget)
    setOpen(false)
    setLimit('')
    setCategory('food')
  }

  if (availableCategories.length === 0) {
    return null
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">Set Budget</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="budget-category">Category</Label>
            <Select value={category} onValueChange={(v) => setCategory(v as ExpenseCategory)}>
              <SelectTrigger id="budget-category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {availableCategories.map(cat => {
                  const Icon = categoryConfig[cat].icon
                  return (
                    <SelectItem key={cat} value={cat}>
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4" />
                        {categoryConfig[cat].label}
                      </div>
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="budget-limit">Monthly Limit</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
              <Input
                id="budget-limit"
                type="number"
                step="0.01"
                value={limit}
                onChange={(e) => setLimit(e.target.value)}
                className="pl-7"
                placeholder="0.00"
                required
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Set Budget
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
