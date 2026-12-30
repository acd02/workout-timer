import { cva } from 'class-variance-authority'

export const button = cva(
  'inline-flex cursor-pointer items-center rounded-md bg-white px-3 py-2 text-2xl font-semibold text-gray-900 shadow-xs inset-ring-1 inset-ring-gray-300 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-75 dark:bg-white/10 dark:text-white dark:shadow-none dark:inset-ring-gray-700 dark:hover:bg-white/20',
  {
    variants: {
      isActive: {
        true: 'inset-ring-3',
      },
    },
  }
)
