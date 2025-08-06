import { useState } from 'react'
import { Copy, Mail, Link, Users, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { useDashboardStore } from '@/lib/store'

export function ShareModal() {
  const { showShareModal, setShareModal } = useDashboardStore()
  const [copied, setCopied] = useState(false)
  const shareUrl = 'https://fintrack.app/wallet-ledger/shared/abc123'

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy link')
    }
  }

  const handleEmailShare = () => {
    const subject = encodeURIComponent('Wallet Ledger - Financial Dashboard')
    const body = encodeURIComponent(`Check out this financial dashboard: ${shareUrl}`)
    window.open(`mailto:?subject=${subject}&body=${body}`)
  }

  const handleTeamInvite = () => {
    console.log('Open team invite modal')
    setShareModal(false)
  }

  return (
    <Dialog open={showShareModal} onOpenChange={setShareModal}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share Wallet Ledger</DialogTitle>
          <DialogDescription>
            Share this dashboard with your team or generate a public link.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="share-link">Share link</Label>
            <div className="flex space-x-2">
              <Input
                id="share-link"
                value={shareUrl}
                readOnly
                className="flex-1"
              />
              <Button size="sm" onClick={handleCopyLink}>
                {copied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
          
          <Separator />
          
          <div className="space-y-2">
            <Label>Quick actions</Label>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" onClick={handleEmailShare} className="justify-start">
                <Mail className="mr-2 h-4 w-4" />
                Email
              </Button>
              <Button variant="outline" onClick={handleTeamInvite} className="justify-start">
                <Users className="mr-2 h-4 w-4" />
                Invite Team
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
