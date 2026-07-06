"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  CreditCard,
  Plus,
  MoreHorizontal,
  Lock,
  Unlock,
  Trash2,
  Eye,
  EyeOff,
  Settings,
  Copy,
  Snowflake,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { DashboardHeader } from "@/components/dashboard/header"
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations"
import { mockCards } from "@/lib/mock-data"
import { toast } from "sonner"

export default function CardsPage() {
  const [showCardNumbers, setShowCardNumbers] = useState<Record<string, boolean>>({})
  const [selectedCard, setSelectedCard] = useState(mockCards[0])
  const [isAddCardOpen, setIsAddCardOpen] = useState(false)

  const toggleCardNumber = (cardId: string) => {
    setShowCardNumbers((prev) => ({
      ...prev,
      [cardId]: !prev[cardId],
    }))
  }

  const copyCardNumber = (last4: string) => {
    navigator.clipboard.writeText(`**** **** **** ${last4}`)
    toast.success("Card number copied to clipboard")
  }

  return (
    <div className="min-h-screen">
      <DashboardHeader title="Cards" subtitle="Manage your debit and credit cards" />

      <div className="p-6 space-y-6">
        {/* Add Card Button */}
        <FadeIn>
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Your Cards</h3>
              <p className="text-sm text-muted-foreground">
                You have {mockCards.length} cards linked to your account
              </p>
            </div>
            <Dialog open={isAddCardOpen} onOpenChange={setIsAddCardOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Card
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Card</DialogTitle>
                  <DialogDescription>
                    Link a new debit or credit card to your account
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Card Number</Label>
                    <Input placeholder="1234 5678 9012 3456" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Expiry Date</Label>
                      <Input placeholder="MM/YY" />
                    </div>
                    <div className="space-y-2">
                      <Label>CVV</Label>
                      <Input placeholder="123" type="password" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Cardholder Name</Label>
                    <Input placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <Label>Card Type</Label>
                    <Select defaultValue="debit">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="debit">Debit Card</SelectItem>
                        <SelectItem value="credit">Credit Card</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddCardOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => {
                    toast.success("Card added successfully!")
                    setIsAddCardOpen(false)
                  }}>
                    Add Card
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </FadeIn>

        {/* Cards Grid */}
        <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mockCards.map((card) => (
            <StaggerItem key={card.id}>
              <motion.div
                whileHover={{ y: -4 }}
                onClick={() => setSelectedCard(card)}
                className="cursor-pointer"
              >
                <div
                  className={`relative p-6 rounded-2xl text-white overflow-hidden h-48 ${
                    card.type === "visa"
                      ? "bg-gradient-to-br from-primary via-primary to-accent"
                      : card.type === "mastercard"
                      ? "bg-gradient-to-br from-orange-500 to-red-500"
                      : "bg-gradient-to-br from-zinc-800 to-zinc-900"
                  } ${selectedCard.id === card.id ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""}`}
                >
                  {/* Background Decoration */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

                  {/* Card Content */}
                  <div className="relative h-full flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs text-white/70">{card.bank}</p>
                        <Badge
                          variant="outline"
                          className={`mt-1 text-xs border-white/30 ${
                            card.status === "active" ? "text-white" : "text-white/50"
                          }`}
                        >
                          {card.status === "active" ? "Active" : "Frozen"}
                        </Badge>
                      </div>
                      <CreditCard className="h-8 w-8 text-white/80" />
                    </div>

                    <div>
                      <p className="text-lg font-mono tracking-wider">
                        {showCardNumbers[card.id]
                          ? `4532 8723 1234 ${card.last4}`
                          : `•••• •••• •••• ${card.last4}`}
                      </p>
                    </div>

                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-xs text-white/70">Card Holder</p>
                        <p className="text-sm font-medium">{card.holder}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-white/70">Expires</p>
                        <p className="text-sm font-medium">{card.expiry}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Selected Card Details */}
        <FadeIn delay={0.3}>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Card Details</CardTitle>
                  <CardDescription>
                    {selectedCard.bank} •••• {selectedCard.last4}
                  </CardDescription>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => toggleCardNumber(selectedCard.id)}>
                      {showCardNumbers[selectedCard.id] ? (
                        <>
                          <EyeOff className="h-4 w-4 mr-2" />
                          Hide Card Number
                        </>
                      ) : (
                        <>
                          <Eye className="h-4 w-4 mr-2" />
                          Show Card Number
                        </>
                      )}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => copyCardNumber(selectedCard.last4)}>
                      <Copy className="h-4 w-4 mr-2" />
                      Copy Card Number
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Settings className="h-4 w-4 mr-2" />
                      Card Settings
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Remove Card
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                {/* Spending Limit */}
                <div className="space-y-4">
                  <h4 className="font-medium">Spending Limit</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Used this month</span>
                      <span className="font-medium">
                        ${selectedCard.spent?.toLocaleString()} / ${selectedCard.limit?.toLocaleString()}
                      </span>
                    </div>
                    <Progress value={((selectedCard.spent || 0) / (selectedCard.limit || 1)) * 100} className="h-2" />
                    <p className="text-xs text-muted-foreground">
                      ${((selectedCard.limit || 0) - (selectedCard.spent || 0)).toLocaleString()} remaining
                    </p>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-4">
                  <h4 className="font-medium">Quick Actions</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant="outline"
                      className="justify-start"
                      onClick={() => toast.success(selectedCard.status === "active" ? "Card frozen" : "Card unfrozen")}
                    >
                      {selectedCard.status === "active" ? (
                        <>
                          <Snowflake className="h-4 w-4 mr-2" />
                          Freeze Card
                        </>
                      ) : (
                        <>
                          <Unlock className="h-4 w-4 mr-2" />
                          Unfreeze
                        </>
                      )}
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <Lock className="h-4 w-4 mr-2" />
                      Change PIN
                    </Button>
                  </div>
                </div>
              </div>

              {/* Card Controls */}
              <div className="mt-6 pt-6 border-t border-border">
                <h4 className="font-medium mb-4">Card Controls</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Online Payments</p>
                      <p className="text-sm text-muted-foreground">Allow online transactions</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">International Transactions</p>
                      <p className="text-sm text-muted-foreground">Allow foreign currency payments</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Contactless Payments</p>
                      <p className="text-sm text-muted-foreground">Allow tap-to-pay transactions</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">ATM Withdrawals</p>
                      <p className="text-sm text-muted-foreground">Allow cash withdrawals at ATMs</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
  )
}
