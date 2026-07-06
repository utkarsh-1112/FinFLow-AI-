"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowLeftRight,
  ArrowUpRight,
  Search,
  User,
  Building2,
  Globe,
  CreditCard,
  Smartphone,
  QrCode,
  ChevronRight,
  Check,
  AlertCircle,
  Clock,
  Loader2,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { DashboardHeader } from "@/components/dashboard/header"
import { FadeIn } from "@/components/animations"
import { mockWallets, mockContacts } from "@/lib/mock-data"
import { toast } from "sonner"

type TransferStep = "recipient" | "amount" | "review" | "success"

const transferMethods = [
  { id: "contact", label: "To Contact", icon: User, description: "Send to saved contacts" },
  { id: "bank", label: "Bank Transfer", icon: Building2, description: "Direct bank deposit" },
  { id: "international", label: "International", icon: Globe, description: "Send abroad" },
  { id: "card", label: "Card Transfer", icon: CreditCard, description: "To debit/credit card" },
  { id: "mobile", label: "Mobile Money", icon: Smartphone, description: "M-Pesa, Venmo, etc." },
  { id: "qr", label: "QR Code", icon: QrCode, description: "Scan to pay" },
]

export default function TransferPage() {
  const [step, setStep] = useState<TransferStep>("recipient")
  const [transferMethod, setTransferMethod] = useState("contact")
  const [selectedContact, setSelectedContact] = useState<typeof mockContacts[0] | null>(null)
  const [amount, setAmount] = useState("")
  const [note, setNote] = useState("")
  const [fromWallet, setFromWallet] = useState("USD")
  const [isProcessing, setIsProcessing] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const selectedWallet = mockWallets.find((w) => w.currency === fromWallet)
  const transferFee = parseFloat(amount) > 1000 ? 2.99 : 0
  const totalAmount = parseFloat(amount || "0") + transferFee

  const filteredContacts = mockContacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleContinue = () => {
    if (step === "recipient" && selectedContact) {
      setStep("amount")
    } else if (step === "amount" && amount) {
      setStep("review")
    } else if (step === "review") {
      handleTransfer()
    }
  }

  const handleTransfer = async () => {
    setIsProcessing(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsProcessing(false)
    setStep("success")
    toast.success("Transfer completed successfully!")
  }

  const resetTransfer = () => {
    setStep("recipient")
    setSelectedContact(null)
    setAmount("")
    setNote("")
    setFromWallet("USD")
  }

  return (
    <div className="min-h-screen">
      <DashboardHeader title="Transfer Money" subtitle="Send money quickly and securely" />

      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          {/* Progress Steps */}
          <FadeIn>
            <div className="flex items-center justify-center mb-8">
              {["recipient", "amount", "review", "success"].map((s, index) => (
                <div key={s} className="flex items-center">
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                      step === s
                        ? "border-primary bg-primary text-primary-foreground"
                        : ["recipient", "amount", "review", "success"].indexOf(step) > index
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-muted-foreground/30 text-muted-foreground"
                    }`}
                  >
                    {["recipient", "amount", "review", "success"].indexOf(step) > index ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      <span className="text-sm font-medium">{index + 1}</span>
                    )}
                  </div>
                  {index < 3 && (
                    <div
                      className={`w-16 md:w-24 h-0.5 mx-2 ${
                        ["recipient", "amount", "review", "success"].indexOf(step) > index
                          ? "bg-primary"
                          : "bg-muted-foreground/30"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </FadeIn>

          <AnimatePresence mode="wait">
            {/* Step 1: Select Recipient */}
            {step === "recipient" && (
              <motion.div
                key="recipient"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                {/* Transfer Methods */}
                <Card>
                  <CardHeader>
                    <CardTitle>Transfer Method</CardTitle>
                    <CardDescription>Choose how you want to send money</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {transferMethods.map((method) => (
                        <motion.button
                          key={method.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setTransferMethod(method.id)}
                          className={`p-4 rounded-xl border text-left transition-all ${
                            transferMethod === method.id
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                        >
                          <method.icon className={`h-6 w-6 mb-2 ${
                            transferMethod === method.id ? "text-primary" : "text-muted-foreground"
                          }`} />
                          <p className="font-medium text-sm">{method.label}</p>
                          <p className="text-xs text-muted-foreground mt-1">{method.description}</p>
                        </motion.button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Select Contact */}
                {transferMethod === "contact" && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Select Recipient</CardTitle>
                      <CardDescription>Choose from your saved contacts</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search contacts..."
                          className="pl-9"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </div>

                      <div className="space-y-2 max-h-64 overflow-y-auto">
                        {filteredContacts.map((contact) => (
                          <motion.button
                            key={contact.id}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            onClick={() => setSelectedContact(contact)}
                            className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all ${
                              selectedContact?.id === contact.id
                                ? "bg-primary/10 border border-primary"
                                : "hover:bg-muted/50 border border-transparent"
                            }`}
                          >
                            <Avatar>
                              <AvatarImage src={contact.avatar} />
                              <AvatarFallback>{contact.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium truncate">{contact.name}</p>
                              <p className="text-sm text-muted-foreground truncate">{contact.email}</p>
                            </div>
                            {contact.isFavorite && (
                              <Badge variant="secondary" className="text-xs">Favorite</Badge>
                            )}
                            {selectedContact?.id === contact.id && (
                              <Check className="h-5 w-5 text-primary" />
                            )}
                          </motion.button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Bank Transfer Form */}
                {transferMethod === "bank" && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Bank Details</CardTitle>
                      <CardDescription>Enter the recipient bank information</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label>Account Holder Name</Label>
                        <Input placeholder="John Doe" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Account Number</Label>
                          <Input placeholder="1234567890" />
                        </div>
                        <div className="space-y-2">
                          <Label>Routing Number</Label>
                          <Input placeholder="021000021" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Bank Name</Label>
                        <Input placeholder="Chase Bank" />
                      </div>
                    </CardContent>
                  </Card>
                )}

                <div className="flex justify-end">
                  <Button
                    onClick={handleContinue}
                    disabled={transferMethod === "contact" && !selectedContact}
                    className="px-8"
                  >
                    Continue
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Enter Amount */}
            {step === "amount" && (
              <motion.div
                key="amount"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Transfer Amount</CardTitle>
                    <CardDescription>
                      Sending to {selectedContact?.name}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label>From Wallet</Label>
                      <Select value={fromWallet} onValueChange={setFromWallet}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {mockWallets.map((wallet) => (
                            <SelectItem key={wallet.id} value={wallet.currency}>
                              {wallet.currency} - {wallet.symbol}{wallet.balance.toLocaleString()}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Amount</Label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-semibold text-muted-foreground">
                          {selectedWallet?.symbol}
                        </span>
                        <Input
                          type="number"
                          placeholder="0.00"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          className="text-3xl font-bold h-16 pl-10 pr-20"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-lg font-medium text-muted-foreground">
                          {fromWallet}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Available: {selectedWallet?.symbol}{selectedWallet?.balance.toLocaleString()}
                      </p>
                    </div>

                    {/* Quick Amount Buttons */}
                    <div className="flex gap-2 flex-wrap">
                      {[50, 100, 250, 500, 1000].map((quickAmount) => (
                        <Button
                          key={quickAmount}
                          variant="outline"
                          size="sm"
                          onClick={() => setAmount(quickAmount.toString())}
                          className={amount === quickAmount.toString() ? "border-primary" : ""}
                        >
                          ${quickAmount}
                        </Button>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <Label>Note (Optional)</Label>
                      <Textarea
                        placeholder="Add a note for the recipient..."
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        rows={3}
                      />
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setStep("recipient")}>
                    Back
                  </Button>
                  <Button
                    onClick={handleContinue}
                    disabled={!amount || parseFloat(amount) <= 0 || parseFloat(amount) > (selectedWallet?.balance || 0)}
                    className="px-8"
                  >
                    Continue
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Review */}
            {step === "review" && (
              <motion.div
                key="review"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Review Transfer</CardTitle>
                    <CardDescription>Please review the details before confirming</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Recipient */}
                    <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50">
                      <Avatar className="h-14 w-14">
                        <AvatarImage src={selectedContact?.avatar} />
                        <AvatarFallback>
                          {selectedContact?.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm text-muted-foreground">Sending to</p>
                        <p className="font-semibold text-lg">{selectedContact?.name}</p>
                        <p className="text-sm text-muted-foreground">{selectedContact?.email}</p>
                      </div>
                    </div>

                    {/* Amount Details */}
                    <div className="space-y-3">
                      <div className="flex justify-between py-2 border-b border-border">
                        <span className="text-muted-foreground">Amount</span>
                        <span className="font-medium">{selectedWallet?.symbol}{parseFloat(amount).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-border">
                        <span className="text-muted-foreground">Transfer Fee</span>
                        <span className="font-medium">
                          {transferFee > 0 ? `${selectedWallet?.symbol}${transferFee}` : "Free"}
                        </span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="font-semibold">Total</span>
                        <span className="font-bold text-lg">{selectedWallet?.symbol}{totalAmount.toLocaleString()}</span>
                      </div>
                    </div>

                    {note && (
                      <div className="p-4 rounded-lg bg-muted/50">
                        <p className="text-sm text-muted-foreground mb-1">Note</p>
                        <p className="text-sm">{note}</p>
                      </div>
                    )}

                    <div className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border border-primary/20">
                      <AlertCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-medium text-primary">Transfer Information</p>
                        <p className="text-muted-foreground mt-1">
                          Funds will be transferred instantly. The recipient will receive a notification
                          once the transfer is complete.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setStep("amount")}>
                    Back
                  </Button>
                  <Button onClick={handleTransfer} disabled={isProcessing} className="px-8">
                    {isProcessing ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        Confirm Transfer
                        <ArrowUpRight className="h-4 w-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 4: Success */}
            {step === "success" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6"
              >
                <Card className="max-w-md mx-auto">
                  <CardContent className="pt-8 pb-6">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", delay: 0.2 }}
                      className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6"
                    >
                      <Check className="h-10 w-10 text-primary" />
                    </motion.div>
                    
                    <h2 className="text-2xl font-bold mb-2">Transfer Successful!</h2>
                    <p className="text-muted-foreground mb-6">
                      Your transfer of {selectedWallet?.symbol}{parseFloat(amount).toLocaleString()} to {selectedContact?.name} has been completed.
                    </p>

                    <div className="p-4 rounded-lg bg-muted/50 text-left space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Transaction ID</span>
                        <span className="font-mono">TXN{Date.now()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Date</span>
                        <span>{new Date().toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Status</span>
                        <Badge className="bg-primary/10 text-primary">Completed</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex gap-4 justify-center">
                  <Button variant="outline" onClick={resetTransfer}>
                    New Transfer
                  </Button>
                  <Button asChild>
                    <a href="/dashboard/transactions">View Transactions</a>
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
