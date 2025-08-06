'use client'

import { useEffect } from 'react'
import { DashboardHeader } from '@/components/dashboard-header'
import { Sidebar } from '@/components/sidebar'
import { WalletHeader } from '@/components/wallet-header'
import { SummaryCards } from '@/components/summary-cards'
import { TransactionTable } from '@/components/transaction-table'
import { LoadingSkeleton } from '@/components/loading-skeleton'
import { ErrorBoundary } from '@/components/error-boundary'
import { ShareModal } from '@/components/share-modal'
import { useDashboardStore } from '@/lib/store'
import { cn } from '@/lib/utils'

function DashboardContent() {
  // const { isLoading, initializeData, isSidebarOpen, toggleSidebar } = useDashboardStore()
  const { isLoading, initializeData, isSidebarOpen } = useDashboardStore()
  
  useEffect(() => {
    initializeData()
  }, [initializeData])
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <DashboardHeader />
        <div className="flex">
          <Sidebar className="hidden md:block" />
          <main className="flex-1 p-4 sm:p-6">
            <div className="max-w-7xl mx-auto">
              <LoadingSkeleton />
            </div>
          </main>
        </div>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      <div className="flex relative">
        <Sidebar className={cn(
          // "fixed left-0 top-16 h-[calc(100vh-4rem)] md:relative md:top-0 md:h-full",
          // "md:block"
          "fixed left-0 top-16 h-[calc(100vh-4rem)] z-50 md:relative md:top-0 md:h-full md:z-auto",
          "transition-transform duration-200 ease-in-out",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )} />
        
        {/* <main className="flex-1 p-4 sm:p-6"> */}
          <main className={cn(
          "flex-1 p-4 sm:p-6 transition-all duration-200 ease-in-out",
          
        )}>
          <div className="max-w-7xl mx-auto space-y-6">
            <WalletHeader />
            <SummaryCards />
            <TransactionTable />
          </div>
        </main>
      </div>
      
      {/* Modals */}
      <ShareModal />
    </div>
  )
}

export default function DashboardPage() {
  return (
    <ErrorBoundary>
      <DashboardContent />
    </ErrorBoundary>
  )
}
