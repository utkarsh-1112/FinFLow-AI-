"use client"

import { motion } from "framer-motion"
import {
  Users,
  CreditCard,
  DollarSign,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownLeft,
  Activity,
  Shield,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations"
import { DashboardHeader } from "@/components/dashboard/header"
import { mockAdminStats, mockFraudAlerts, mockTransactions } from "@/lib/mock-data"
import Link from "next/link"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const revenueData = [
  { date: "Mon", revenue: 12400, users: 234 },
  { date: "Tue", revenue: 15600, users: 312 },
  { date: "Wed", revenue: 14200, users: 287 },
  { date: "Thu", revenue: 18900, users: 398 },
  { date: "Fri", revenue: 22100, users: 456 },
  { date: "Sat", revenue: 19800, users: 421 },
  { date: "Sun", revenue: 16500, users: 356 },
]

export default function AdminDashboardPage() {
  const stats = [
    {
      title: "Total Users",
      value: mockAdminStats.totalUsers.toLocaleString(),
      change: "+12.5%",
      trend: "up",
      icon: Users,
      color: "bg-primary/10 text-primary",
    },
    {
      title: "Total Transactions",
      value: mockAdminStats.totalTransactions.toLocaleString(),
      change: "+8.2%",
      trend: "up",
      icon: CreditCard,
      color: "bg-accent/10 text-accent",
    },
    {
      title: "Total Revenue",
      value: `$${(mockAdminStats.totalRevenue / 1000000).toFixed(2)}M`,
      change: "+15.3%",
      trend: "up",
      icon: DollarSign,
      color: "bg-chart-3/10 text-chart-3",
    },
    {
      title: "Fraud Alerts",
      value: mockAdminStats.fraudAlerts.toString(),
      change: "-23.1%",
      trend: "down",
      icon: AlertTriangle,
      color: "bg-destructive/10 text-destructive",
    },
  ]

  return (
    <div className="min-h-screen">
      <DashboardHeader title="Admin Dashboard" subtitle="System overview and monitoring" />

      <div className="p-6 space-y-6">
        {/* Stats Grid */}
        <StaggerContainer className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem key={stat.title}>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">{stat.title}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                    <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                      <stat.icon className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-1">
                    {stat.trend === "up" ? (
                      <TrendingUp className="h-4 w-4 text-primary" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-primary" />
                    )}
                    <span className={`text-sm ${stat.trend === "up" ? "text-primary" : "text-primary"}`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-muted-foreground">from last month</span>
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Revenue Chart & Fraud Alerts */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Revenue Chart */}
          <FadeIn delay={0.2}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Revenue Overview
                </CardTitle>
                <CardDescription>Daily revenue for the past week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="date" className="text-sm" />
                      <YAxis className="text-sm" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                        formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]}
                      />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="hsl(var(--primary))"
                        fillOpacity={1}
                        fill="url(#colorRevenue)"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Fraud Alerts */}
          <FadeIn delay={0.3}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    Fraud Alerts
                  </CardTitle>
                  <CardDescription>Recent suspicious activities</CardDescription>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/admin/fraud">View All</Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockFraudAlerts.slice(0, 4).map((alert) => (
                    <motion.div
                      key={alert.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center justify-between p-3 rounded-lg border border-destructive/20 bg-destructive/5"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                          alert.severity === "high" ? "bg-destructive/20" : 
                          alert.severity === "medium" ? "bg-yellow-500/20" : "bg-muted"
                        }`}>
                          <Shield className={`h-5 w-5 ${
                            alert.severity === "high" ? "text-destructive" : 
                            alert.severity === "medium" ? "text-yellow-500" : "text-muted-foreground"
                          }`} />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{alert.type}</p>
                          <p className="text-xs text-muted-foreground">{alert.description}</p>
                        </div>
                      </div>
                      <Badge variant={
                        alert.severity === "high" ? "destructive" : 
                        alert.severity === "medium" ? "default" : "secondary"
                      }>
                        {alert.severity}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        {/* Recent Transactions & Active Users */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Recent Transactions */}
          <FadeIn delay={0.4}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Recent Transactions</CardTitle>
                  <CardDescription>Latest platform transactions</CardDescription>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/admin/transactions">View All</Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockTransactions.slice(0, 5).map((transaction) => (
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
                          <p className="font-medium text-sm">{transaction.description}</p>
                          <p className="text-xs text-muted-foreground">{transaction.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold ${
                          transaction.type === "credit" ? "text-primary" : "text-destructive"
                        }`}>
                          {transaction.type === "credit" ? "+" : "-"}${transaction.amount.toLocaleString()}
                        </p>
                        <Badge variant="outline" className="text-xs">
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* System Health */}
          <FadeIn delay={0.5}>
            <Card>
              <CardHeader>
                <CardTitle>System Health</CardTitle>
                <CardDescription>Current system status and metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "API Response Time", value: "45ms", status: "healthy", percentage: 95 },
                    { name: "Database Load", value: "32%", status: "healthy", percentage: 32 },
                    { name: "Memory Usage", value: "68%", status: "warning", percentage: 68 },
                    { name: "Active Sessions", value: "1,234", status: "healthy", percentage: 45 },
                    { name: "Error Rate", value: "0.02%", status: "healthy", percentage: 2 },
                  ].map((metric) => (
                    <div key={metric.name} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{metric.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">{metric.value}</span>
                          <div className={`h-2 w-2 rounded-full ${
                            metric.status === "healthy" ? "bg-primary" : 
                            metric.status === "warning" ? "bg-yellow-500" : "bg-destructive"
                          }`} />
                        </div>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            metric.status === "healthy" ? "bg-primary" : 
                            metric.status === "warning" ? "bg-yellow-500" : "bg-destructive"
                          }`}
                          style={{ width: `${metric.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </div>
    </div>
  )
}
