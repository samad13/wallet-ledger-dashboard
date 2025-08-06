import { MoreHorizontal, Download, Eye, Settings, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface CardOptionsMenuProps {
  cardTitle: string
  onExport?: () => void
  onViewDetails?: () => void
  onSettings?: () => void
  onRemove?: () => void
}

export function CardOptionsMenu({ 
  cardTitle, 
  onExport, 
  onViewDetails, 
  onSettings, 
  onRemove 
}: CardOptionsMenuProps) {
  const handleAction = (action: string) => {
    switch (action) {
      case 'export':
        onExport?.()
        break
      case 'view':
        onViewDetails?.()
        break
      case 'settings':
        onSettings?.()
        break
      case 'remove':
        onRemove?.()
        break
      default:
        break
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-6 w-6">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => handleAction('view')}>
          <Eye className="mr-2 h-4 w-4" />
          View Details
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleAction('export')}>
          <Download className="mr-2 h-4 w-4" />
          Export Data
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => handleAction('settings')}>
          <Settings className="mr-2 h-4 w-4" />
          Card Settings
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => handleAction('remove')}
          className="text-red-600 focus:text-red-600"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Remove Card
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
