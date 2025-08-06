import { FileX, Search, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AddTransactionModal } from './add-transaction-modal'

interface EmptyStateProps {
  type: 'no-data' | 'no-search-results'
  onAction?: () => void
}

export function EmptyState({ type, onAction }: EmptyStateProps) {
  if (type === 'no-search-results') {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4">
        <div className="rounded-full bg-gray-100 p-4 mb-4">
          <Search className="h-8 w-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
        <p className="text-gray-500 text-center mb-4 max-w-sm">
          We couldn't find any transactions matching your search. Try adjusting your search terms.
        </p>
        <Button variant="outline" onClick={onAction}>
          Clear search
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="rounded-full bg-gray-100 p-4 mb-4">
        <FileX className="h-8 w-8 text-gray-400" />
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">No transactions yet</h3>
      <p className="text-gray-500 text-center mb-4 max-w-sm">
        Get started by adding your first transaction to see your financial overview.
      </p>
      <AddTransactionModal />
    </div>
  )
}
