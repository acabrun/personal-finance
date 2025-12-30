import { 
  Hamburger, 
  ShoppingCart, 
  Car, 
  House, 
  GameController, 
  Heart,
  Lightbulb,
  DotsThree
} from '@phosphor-icons/react'
import { ExpenseCategory } from './types'

export const categoryConfig: Record<ExpenseCategory, { label: string; icon: React.ComponentType<any> }> = {
  food: { label: 'Food & Dining', icon: Hamburger },
  shopping: { label: 'Shopping', icon: ShoppingCart },
  transport: { label: 'Transportation', icon: Car },
  housing: { label: 'Housing', icon: House },
  entertainment: { label: 'Entertainment', icon: GameController },
  health: { label: 'Health', icon: Heart },
  utilities: { label: 'Utilities', icon: Lightbulb },
  other: { label: 'Other', icon: DotsThree },
}

export const categoryColors: Record<ExpenseCategory, string> = {
  food: 'oklch(0.70 0.18 145)',
  shopping: 'oklch(0.68 0.19 25)',
  transport: 'oklch(0.60 0.22 280)',
  housing: 'oklch(0.55 0.20 210)',
  entertainment: 'oklch(0.65 0.18 330)',
  health: 'oklch(0.62 0.20 10)',
  utilities: 'oklch(0.68 0.15 75)',
  other: 'oklch(0.55 0.08 240)',
}
