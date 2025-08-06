import { MoreHorizontal, TrendingUp, TrendingDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { CardOptionsMenu } from './card-options-menu'
import { useDashboardStore } from '@/lib/store'

export function SummaryCards() {
  const { summary, isLoading, exportData } = useDashboardStore()
  
  const handleCardAction = (cardTitle: string, action: string) => {
    switch (action) {
      case 'export':
        exportData('csv')
        console.log(`Exporting ${cardTitle} data`)
        break
      case 'view':
        console.log(`Viewing ${cardTitle} details`)
        break
      case 'settings':
        console.log(`Opening ${cardTitle} settings`)
        break
      case 'remove':
        console.log(`Removing ${cardTitle} card`)
        break
      default:
        break
    }
  }
  
  const cards = [
    {
      title: 'Total Balance',
      value: `$${summary.totalBalance.toLocaleString()}`,
      change: `${summary.balanceChange > 0 ? '+' : ''}${summary.balanceChange}%`,
      positive: summary.balanceChange > 0,
    },
    {
      title: 'Total Credits',
      value: `$${summary.totalCredits.toLocaleString()}`,
      change: `+${summary.creditsChange}%`,
      positive: summary.creditsChange > 0,
    },
    {
      title: 'Total Debits',
      value: `$${summary.totalDebits.toLocaleString()}`,
      change: `${summary.debitsChange}%`,
      positive: summary.debitsChange > 0,
    },
    {
      title: 'Transactions',
      value: summary.transactionCount.toString(),
      change: `+${summary.transactionChange}%`,
      positive: summary.transactionChange > 0,
    },
  ]
  
  if (isLoading) {
    return (
      <div className="space-y-4">
        <h2 className="text-lg font-medium">Summary</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="bg-gray-50 animate-pulse">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="h-4 bg-gray-200 rounded w-20"></div>
                <div className="h-6 w-6 bg-gray-200 rounded"></div>
              </CardHeader>
              <CardContent>
                <div className="h-8 bg-gray-200 rounded w-16 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-10"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }
  
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-medium">Summary</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <Card key={card.title} className="bg-[#EAEFF0] hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <h3 className="text-sm font-medium text-gray-600">{card.title}</h3>
              <CardOptionsMenu
                cardTitle={card.title}
                onExport={() => handleCardAction(card.title, 'export')}
                onViewDetails={() => handleCardAction(card.title, 'view')}
                onSettings={() => handleCardAction(card.title, 'settings')}
                onRemove={() => handleCardAction(card.title, 'remove')}
              />
            </CardHeader>
            <CardContent onClick={() => handleCardAction(card.title, 'view')}>
              <div className="text-2xl font-bold">{card.value}</div>
              <div className={`text-xs flex items-center gap-1 ${card.positive ? 'text-green-600' : 'text-red-600'}`}>
                {card.positive ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {card.change}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
