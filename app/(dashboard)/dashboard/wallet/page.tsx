"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Wallet,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  MoreHorizontal,
  Copy,
  Eye,
  EyeOff,
  TrendingUp,
  RefreshCw,
  ExternalLink,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { DashboardHeader } from "@/components/dashboard/header"
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations"
import { mockWallets, mockTransactions } from "@/lib/mock-data"
import { toast } from "sonner"

const currencyFlags: Record<string, string> = {
  USD: "🇺🇸",
  EUR: "🇪🇺",
  GBP: "🇬🇧",
  BTC: "₿",
  ETH: "Ξ",
}

export default function WalletPage() {
  const [showBalances, setShowBalances] = useState(true)
  const [selectedWallet, setSelectedWallet] = useState(mockWallets[0])
  const [isAddFundsOpen, setIsAddFundsOpen] = useState(false)
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false)

  const totalBalance = mockWallets.reduce((sum, wallet) => {
    if (wallet.currency === "USD") return sum + wallet.balance
    if (wallet.currency === "EUR") return sum + wallet.balance * 1.08
    if (wallet.currency === "GBP") return sum + wallet.balance * 1.26
    return sum + wallet.balance
  }, 0)

  const copyAccountNumber = (accountNumber: string) => {
    navigator.clipboard.writeText(accountNumber)
    toast.success("Account number copied to clipboard")
  }

  const walletTransactions = mockTransactions.filter(
    (t) => t.wallet === selectedWallet.currency
  ).slice(0, 5)

  return (
    <div className="min-h-screen">
      <DashboardHeader title="Wallet" subtitle="Manage your multi-currency wallets" />

      <div className="p-6 space-y-6">
        {/* Total Balance Card */}
        <FadeIn>
          <Card className="bg-gradient-to-br from-primary via-primary to-accent text-primary-foreground overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
            <CardContent className="p-8 relative">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-primary-foreground/80 text-sm font-medium">Total Portfolio Value</p>
                  <div className="flex items-center gap-3 mt-2">
                    <h2 className="text-4xl font-bold">
                      {showBalances ? `$${totalBalance.toLocaleString("en-US", { minimumFractionDigits: 2 })}` : "••••••••"}
                    </h2>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-white/10"
                      onClick={() => setShowBalances(!showBalances)}
                    >
                      {showBalances ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </Button>
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-sm font-medium">+$2,430.50 (8.2%) this month</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Dialog open={isAddFundsOpen} onOpenChange={setIsAddFundsOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-white text-primary hover:bg-white/90">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Funds
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Funds</DialogTitle>
                        <DialogDescription>
                          Add money to your wallet via bank transfer or card
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label>Select Wallet</Label>
                          <Select defaultValue="USD">
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {mockWallets.map((wallet) => (
                                <SelectItem key={wallet.id} value={wallet.currency}>
                                  {currencyFlags[wallet.currency]} {wallet.currency} Wallet
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Amount</Label>
                          <Input type="number" placeholder="0.00" />
                        </div>
                        <div className="space-y-2">
                          <Label>Payment Method</Label>
                          <Select defaultValue="card">
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="card">Credit/Debit Card</SelectItem>
                              <SelectItem value="bank">Bank Transfer</SelectItem>
                              <SelectItem value="apple">Apple Pay</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsAddFundsOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={() => {
                          toast.success("Funds added successfully!")
                          setIsAddFundsOpen(false)
                        }}>
                          Add Funds
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>

                  <Dialog open={isWithdrawOpen} onOpenChange={setIsWithdrawOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="border-white/20 text-primary-foreground hover:bg-white/10">
                        <ArrowUpRight className="h-4 w-4 mr-2" />
                        Withdraw
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Withdraw Funds</DialogTitle>
                        <DialogDescription>
                          Transfer money to your bank account
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label>From Wallet</Label>
                          <Select defaultValue="USD">
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {mockWallets.map((wallet) => (
                                <SelectItem key={wallet.id} value={wallet.currency}>
                                  {currencyFlags[wallet.currency]} {wallet.currency} - {showBalances ? wallet.balance.toLocaleString() : "••••"}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Amount</Label>
                          <Input type="number" placeholder="0.00" />
                        </div>
                        <div className="space-y-2">
                          <Label>Bank Account</Label>
                          <Select defaultValue="primary">
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="primary">Chase Bank ••••4523</SelectItem>
                              <SelectItem value="secondary">Bank of America ••••7891</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsWithdrawOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={() => {
                          toast.success("Withdrawal initiated!")
                          setIsWithdrawOpen(false)
                        }}>
                          Withdraw
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Wallets Grid */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Your Wallets</h3>
            <Button variant="outline" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Create Wallet
            </Button>
          </div>

          <StaggerContainer className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {mockWallets.map((wallet) => (
              <StaggerItem key={wallet.id}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedWallet(wallet)}
                  className={`cursor-pointer`}
                >
                  <Card className={`transition-all ${
                    selectedWallet.id === wallet.id ? "ring-2 ring-primary" : ""
                  }`}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{currencyFlags[wallet.currency]}</span>
                          <span className="font-medium">{wallet.currency}</span>
                        </div>
                        <Badge variant={wallet.isDefault ? "default" : "secondary"} className="text-xs">
                          {wallet.isDefault ? "Primary" : "Active"}
                        </Badge>
                      </div>
                      <p className="text-2xl font-bold">
                        {showBalances 
                          ? `${wallet.symbol}${wallet.balance.toLocaleString("en-US", { minimumFractionDigits: 2 })}`
                          : "••••••"
                        }
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {wallet.name}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* Selected Wallet Details */}
        <FadeIn delay={0.3}>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <span className="text-2xl">{currencyFlags[selectedWallet.currency]}</span>
                  </div>
                  <div>
                    <CardTitle>{selectedWallet.name}</CardTitle>
                    <CardDescription>Account details and recent activity</CardDescription>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>View Statement</DropdownMenuItem>
                    <DropdownMenuItem>Set as Primary</DropdownMenuItem>
                    <DropdownMenuItem>Export Transactions</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">Close Wallet</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="details">
                <TabsList>
                  <TabsTrigger value="details">Account Details</TabsTrigger>
                  <TabsTrigger value="activity">Recent Activity</TabsTrigger>
                </TabsList>
                <TabsContent value="details" className="space-y-4 mt-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-4">
                      <div className="p-4 rounded-lg bg-muted/50">
                        <p className="text-sm text-muted-foreground">Account Number</p>
                        <div className="flex items-center justify-between mt-1">
                          <p className="font-mono font-medium">{selectedWallet.accountNumber}</p>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8"
                            onClick={() => copyAccountNumber(selectedWallet.accountNumber)}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="p-4 rounded-lg bg-muted/50">
                        <p className="text-sm text-muted-foreground">Routing Number</p>
                        <div className="flex items-center justify-between mt-1">
                          <p className="font-mono font-medium">021000021</p>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 rounded-lg bg-muted/50">
                        <p className="text-sm text-muted-foreground">Available Balance</p>
                        <p className="text-xl font-bold mt-1">
                          {showBalances 
                            ? `${selectedWallet.symbol}${selectedWallet.balance.toLocaleString("en-US", { minimumFractionDigits: 2 })}`
                            : "••••••"
                          }
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-muted/50">
                        <p className="text-sm text-muted-foreground">Pending Transactions</p>
                        <p className="text-xl font-bold mt-1">{selectedWallet.symbol}0.00</p>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="activity" className="mt-4">
                  <div className="space-y-3">
                    {walletTransactions.length > 0 ? walletTransactions.map((transaction) => (
                      <div
                        key={transaction.id}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                            transaction.type === "credit" ? "bg-primary/10" : "bg-destructive/10"
                          }`}>
                            {transaction.type === "credit" ? (
                              <ArrowDownLeft className="h-5 w-5 text-primary" />
                            ) : (
                              <ArrowUpRight className="h-5 w-5 text-destructive" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{transaction.description}</p>
                            <p className="text-sm text-muted-foreground">{transaction.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-semibold ${
                            transaction.type === "credit" ? "text-primary" : "text-destructive"
                          }`}>
                            {transaction.type === "credit" ? "+" : "-"}
                            {selectedWallet.symbol}{transaction.amount.toLocaleString()}
                          </p>
                          <Badge variant="outline" className="text-xs">
                            {transaction.status}
                          </Badge>
                        </div>
                      </div>
                    )) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <Wallet className="h-12 w-12 mx-auto mb-3 opacity-50" />
                        <p>No transactions for this wallet yet</p>
                      </div>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
  )
}
