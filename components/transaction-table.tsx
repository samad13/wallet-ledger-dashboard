import { ChevronDown, ChevronUp, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useDashboardStore } from '@/lib/store'
import { EmptyState } from './empty-state'
import type { Transaction } from '@/lib/store'

export function TransactionTable() {
  const { 
    filteredTransactions, 
    sortField, 
    sortDirection, 
    setSorting, 
    searchQuery, 
    setSearchQuery,
    error 
  } = useDashboardStore()
  
  const handleSort = (field: keyof Transaction) => {
    setSorting(field)
  }
  
  const clearSearch = () => {
    setSearchQuery('')
  }
  
  const SortButton = ({ field, children }: { field: keyof Transaction; children: React.ReactNode }) => (
    <Button
      variant="ghost"
      className="h-auto p-0 font-medium text-gray-600 hover:text-gray-900 text-left justify-start"
      onClick={() => handleSort(field)}
    >
      <span className="flex items-center gap-1">
        {children}
        {sortField === field ? (
          sortDirection === 'asc' ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )
        ) : (
          <ChevronDown className="h-4 w-4 opacity-50" />
        )}
      </span>
    </Button>
  )
  
  if (error) {
    return (
      <div className="space-y-4">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      </div>
    )
  }
  
  if (filteredTransactions.length === 0) {
    return (
      <div className="space-y-4">
        <div className="rounded-lg border bg-white">
          <EmptyState 
            type={searchQuery ? 'no-search-results' : 'no-data'}
            onAction={searchQuery ? clearSearch : undefined}
          />
        </div>
      </div>
    )
  }
  
  return (
    <div className="space-y-4">
      <div className="rounded-lg border bg-white overflow-hidden">
        
        {/* Mobile Card View */}
        <div className="md:hidden">
          <div className="divide-y">
            {filteredTransactions.map((transaction) => (
              <div key={transaction.id} className="p-4 hover:bg-gray-50">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-2 w-2 rounded-full ${
                        transaction.type === 'Credit' ? 'bg-green-500' : 'bg-red-500'
                      }`}
                    />
                    <span className="font-medium">{transaction.remark}</span>
                  </div>
                  <span className={`font-bold ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {transaction.amount > 0 ? '' : '-'}${Math.abs(transaction.amount).toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{new Date(transaction.date).toLocaleDateString()}</span>
                  <div className="flex items-center gap-2">
                    <span>{transaction.currency}</span>
                    <span>{transaction.type}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Desktop Table View */}
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow className="border-b">
                <TableHead className="w-32">
                  <SortButton field="date">Date</SortButton>
                </TableHead>
                <TableHead className="w-24">
                  <SortButton field="remark">Remark</SortButton>
                </TableHead>
                <TableHead className="w-24">
                  <SortButton field="amount">Amount</SortButton>
                </TableHead>
                <TableHead className="w-24">
                  <SortButton field="currency">Currency</SortButton>
                </TableHead>
                <TableHead className="w-24">
                  <SortButton field="type">Type</SortButton>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTransactions.map((transaction) => (
                <TableRow key={transaction.id} className="hover:bg-gray-50">
                  <TableCell className="font-medium">
                    {new Date(transaction.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell>{transaction.remark}</TableCell>
                  <TableCell className="">
                    <span className={transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}>
                      {transaction.amount > 0 ? '' : '-'}${Math.abs(transaction.amount).toLocaleString()}
                    </span>
                  </TableCell>
                  <TableCell>{transaction.currency}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div
                        className={`h-2 w-2 rounded-full ${
                          transaction.type === 'Credit' ? 'bg-green-500' : 'bg-red-500'
                        }`}
                      />
                      <span className="text-sm">{transaction.type}</span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
      
      {/* Search Results Count */}
      <div className="text-sm text-gray-500 text-center">
        Showing {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''}
        {searchQuery && ` for "${searchQuery}"`}
      </div>
    </div>
  )
}
