"use client"

import { motion } from "framer-motion"
import {
  ArrowUpRight,
  ArrowDownLeft,
  TrendingUp,
  TrendingDown,
  Wallet,
  CreditCard,
  ArrowLeftRight,
  MoreHorizontal,
  Eye,
  EyeOff,
  Plus,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { DashboardHeader } from "@/components/dashboard/header"
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations"
import { mockTransactions, mockWallets, mockCards, quickActions } from "@/lib/mock-data"
import { useState } from "react"
import Link from "next/link"

export default function DashboardPage() {
  const [showBalance, setShowBalance] = useState(true)
  const totalBalance = mockWallets.reduce((sum, wallet) => sum + wallet.balance, 0)
  const recentTransactions = mockTransactions.slice(0, 5)

  const stats = [
    {
      title: "Total Balance",
      value: showBalance ? `$${totalBalance.toLocaleString()}` : "••••••",
      change: "+12.5%",
      trend: "up",
      icon: Wallet,
    },
    {
      title: "Income This Month",
      value: showBalance ? "$8,450" : "••••••",
      change: "+8.2%",
      trend: "up",
      icon: ArrowDownLeft,
    },
    {
      title: "Expenses This Month",
      value: showBalance ? "$3,280" : "••••••",
      change: "-2.4%",
      trend: "down",
      icon: ArrowUpRight,
    },
    {
      title: "Active Cards",
      value: "3",
      change: "No change",
      trend: "neutral",
      icon: CreditCard,
    },
  ]

  return (
    <div className="min-h-screen">
      <DashboardHeader title="Dashboard" subtitle="Welcome back, John" />
      
      <div className="p-6 space-y-6">
        {/* Stats Grid */}
        <StaggerContainer className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <StaggerItem key={stat.title}>
              <Card className="relative overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">{stat.title}</p>
                      <div className="flex items-center gap-2">
                        <p className="text-2xl font-bold">{stat.value}</p>
                        {stat.title === "Total Balance" && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => setShowBalance(!showBalance)}
                          >
                            {showBalance ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </Button>
                        )}
                      </div>
                    </div>
                    <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${
                      stat.trend === "up" ? "bg-primary/10" : stat.trend === "down" ? "bg-destructive/10" : "bg-muted"
                    }`}>
                      <stat.icon className={`h-6 w-6 ${
                        stat.trend === "up" ? "text-primary" : stat.trend === "down" ? "text-destructive" : "text-muted-foreground"
                      }`} />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-1">
                    {stat.trend === "up" && <TrendingUp className="h-4 w-4 text-primary" />}
                    {stat.trend === "down" && <TrendingDown className="h-4 w-4 text-destructive" />}
                    <span className={`text-sm ${
                      stat.trend === "up" ? "text-primary" : stat.trend === "down" ? "text-destructive" : "text-muted-foreground"
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-muted-foreground">from last month</span>
                  </div>
                </CardContent>
                <div className={`absolute bottom-0 left-0 right-0 h-1 ${
                  stat.trend === "up" ? "bg-primary" : stat.trend === "down" ? "bg-destructive" : "bg-muted"
                }`} />
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Quick Actions */}
        <FadeIn delay={0.2}>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {quickActions.map((action) => {
                  const Icon = {
                    ArrowUpRight,
                    ArrowDownLeft,
                    ArrowLeftRight,
                    CreditCard,
                    Plus,
                    Wallet,
                  }[action.icon] || ArrowUpRight
                  
                  return (
                    <Link key={action.id} href={action.href}>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex flex-col items-center gap-3 p-4 rounded-xl border border-border bg-card hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${action.color}`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-sm font-medium text-center">{action.label}</span>
                      </motion.div>
                    </Link>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Recent Transactions */}
          <FadeIn delay={0.3} className="lg:col-span-2">
            <Card className="h-full">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Recent Transactions</CardTitle>
                  <CardDescription>Your latest financial activities</CardDescription>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/dashboard/transactions">View All</Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentTransactions.map((transaction) => (
                    <motion.div
                      key={transaction.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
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
                          <p className="text-sm text-muted-foreground">{transaction.category}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold ${
                          transaction.type === "credit" ? "text-primary" : "text-destructive"
                        }`}>
                          {transaction.type === "credit" ? "+" : "-"}${transaction.amount.toLocaleString()}
                        </p>
                        <p className="text-xs text-muted-foreground">{transaction.date}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* My Cards */}
          <FadeIn delay={0.4}>
            <Card className="h-full">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">My Cards</CardTitle>
                <Button variant="ghost" size="icon">
                  <Plus className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockCards.slice(0, 2).map((card, index) => (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative p-4 rounded-xl text-white overflow-hidden ${
                      card.type === "visa" 
                        ? "bg-gradient-to-br from-primary to-primary/80" 
                        : "bg-gradient-to-br from-zinc-800 to-zinc-900"
                    }`}
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                    <div className="relative">
                      <p className="text-xs text-white/70">{card.bank}</p>
                      <p className="text-lg font-mono mt-3 tracking-wider">
                        •••• •••• •••• {card.last4}
                      </p>
                      <div className="flex justify-between items-end mt-4">
                        <div>
                          <p className="text-xs text-white/70">Card Holder</p>
                          <p className="text-sm font-medium">{card.holder}</p>
                        </div>
                        <p className="text-sm font-medium uppercase">{card.type}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/dashboard/cards">Manage Cards</Link>
                </Button>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        {/* Spending Overview */}
        <FadeIn delay={0.5}>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Spending Overview</CardTitle>
              <CardDescription>Your spending by category this month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { category: "Shopping", amount: 1240, total: 2000, color: "bg-primary" },
                  { category: "Food & Dining", amount: 680, total: 1000, color: "bg-accent" },
                  { category: "Transportation", amount: 320, total: 500, color: "bg-chart-3" },
                  { category: "Entertainment", amount: 180, total: 300, color: "bg-chart-4" },
                ].map((item) => (
                  <div key={item.category} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{item.category}</span>
                      <span className="text-muted-foreground">
                        ${item.amount} / ${item.total}
                      </span>
                    </div>
                    <Progress value={(item.amount / item.total) * 100} className={`h-2 [&>div]:${item.color}`} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
  )
}
