"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  AlertTriangle,
  Shield,
  Eye,
  Ban,
  CheckCircle,
  Clock,
  Search,
  Filter,
  AlertCircle,
  MapPin,
  CreditCard,
  User,
  Activity,
  TrendingUp,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DashboardHeader } from "@/components/dashboard/header"
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations"
import { mockFraudAlerts } from "@/lib/mock-data"
import { toast } from "sonner"

export default function FraudMonitorPage() {
  const [selectedAlert, setSelectedAlert] = useState<typeof mockFraudAlerts[0] | null>(null)
  const [filterSeverity, setFilterSeverity] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredAlerts = mockFraudAlerts.filter((alert) => {
    const matchesSeverity = filterSeverity === "all" || alert.severity === filterSeverity
    const matchesStatus = filterStatus === "all" || alert.status === filterStatus
    const matchesSearch = 
      alert.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.userId.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSeverity && matchesStatus && matchesSearch
  })

  const stats = [
    { label: "Total Alerts", value: mockFraudAlerts.length, icon: AlertTriangle, color: "text-destructive" },
    { label: "High Severity", value: mockFraudAlerts.filter(a => a.severity === "high").length, icon: AlertCircle, color: "text-destructive" },
    { label: "Pending Review", value: mockFraudAlerts.filter(a => a.status === "pending").length, icon: Clock, color: "text-yellow-500" },
    { label: "Resolved", value: mockFraudAlerts.filter(a => a.status === "resolved").length, icon: CheckCircle, color: "text-primary" },
  ]

  const handleApprove = (alert: typeof mockFraudAlerts[0]) => {
    toast.success(`Alert ${alert.id} marked as safe`)
    setSelectedAlert(null)
  }

  const handleBlock = (alert: typeof mockFraudAlerts[0]) => {
    toast.success(`User ${alert.userId} has been blocked`)
    setSelectedAlert(null)
  }

  const severityColors = {
    high: "bg-destructive/10 text-destructive border-destructive/20",
    medium: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
    low: "bg-muted text-muted-foreground border-border",
  }

  const statusColors = {
    pending: "bg-yellow-500/10 text-yellow-600",
    investigating: "bg-blue-500/10 text-blue-600",
    resolved: "bg-primary/10 text-primary",
    blocked: "bg-destructive/10 text-destructive",
  }

  return (
    <div className="min-h-screen">
      <DashboardHeader title="Fraud Monitor" subtitle="Detect and prevent fraudulent activities" />

      <div className="p-6 space-y-6">
        {/* Stats */}
        <StaggerContainer className="grid gap-4 md:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                    <stat.icon className={`h-8 w-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Real-time Monitoring */}
        <FadeIn delay={0.2}>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-destructive" />
                    Real-time Fraud Detection
                  </CardTitle>
                  <CardDescription>Live monitoring of suspicious activities</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10">
                    <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-sm font-medium text-primary">Live</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Filters */}
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by type or user ID..."
                    className="pl-9"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Select value={filterSeverity} onValueChange={setFilterSeverity}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Severity</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="investigating">Investigating</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="blocked">Blocked</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Alerts List */}
              <div className="space-y-3">
                {filteredAlerts.map((alert, index) => (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`p-4 rounded-lg border cursor-pointer transition-all hover:shadow-md ${severityColors[alert.severity]}`}
                    onClick={() => setSelectedAlert(alert)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`h-12 w-12 rounded-full flex items-center justify-center ${
                          alert.severity === "high" ? "bg-destructive/20" :
                          alert.severity === "medium" ? "bg-yellow-500/20" : "bg-muted"
                        }`}>
                          <Shield className={`h-6 w-6 ${
                            alert.severity === "high" ? "text-destructive" :
                            alert.severity === "medium" ? "text-yellow-500" : "text-muted-foreground"
                          }`} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-semibold">{alert.type}</p>
                            <Badge className={severityColors[alert.severity]}>
                              {alert.severity}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{alert.description}</p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {alert.userId}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {alert.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {alert.timestamp}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={statusColors[alert.status as keyof typeof statusColors]}>
                          {alert.status}
                        </Badge>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleApprove(alert)
                            }}
                          >
                            <CheckCircle className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-destructive hover:text-destructive"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleBlock(alert)
                            }}
                          >
                            <Ban className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Fraud Patterns */}
        <FadeIn delay={0.3}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Common Fraud Patterns
              </CardTitle>
              <CardDescription>Detected patterns and trends in fraudulent activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  {
                    pattern: "Multiple Failed Logins",
                    count: 45,
                    trend: "+12%",
                    description: "Repeated login attempts from different IPs",
                  },
                  {
                    pattern: "Unusual Transfer Amounts",
                    count: 23,
                    trend: "-5%",
                    description: "Transfers exceeding normal user patterns",
                  },
                  {
                    pattern: "Geographic Anomalies",
                    count: 18,
                    trend: "+8%",
                    description: "Transactions from unexpected locations",
                  },
                ].map((pattern) => (
                  <Card key={pattern.pattern}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold">{pattern.pattern}</p>
                        <Badge variant="outline">{pattern.count} cases</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{pattern.description}</p>
                      <div className="flex items-center gap-1 text-sm">
                        <TrendingUp className={`h-4 w-4 ${pattern.trend.startsWith("+") ? "text-destructive" : "text-primary"}`} />
                        <span className={pattern.trend.startsWith("+") ? "text-destructive" : "text-primary"}>
                          {pattern.trend}
                        </span>
                        <span className="text-muted-foreground">vs last week</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      {/* Alert Details Dialog */}
      <Dialog open={!!selectedAlert} onOpenChange={() => setSelectedAlert(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Fraud Alert Details
            </DialogTitle>
            <DialogDescription>
              Review the details and take appropriate action
            </DialogDescription>
          </DialogHeader>
          {selectedAlert && (
            <div className="space-y-6">
              {/* Alert Summary */}
              <div className={`p-4 rounded-lg border ${severityColors[selectedAlert.severity]}`}>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-lg">{selectedAlert.type}</h4>
                  <Badge className={severityColors[selectedAlert.severity]}>
                    {selectedAlert.severity} severity
                  </Badge>
                </div>
                <p className="text-muted-foreground">{selectedAlert.description}</p>
              </div>

              {/* User Information */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-3">
                  <h4 className="font-semibold">User Information</h4>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <Avatar>
                      <AvatarImage src={`https://avatar.vercel.sh/${selectedAlert.userId}`} />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{selectedAlert.userId}</p>
                      <p className="text-sm text-muted-foreground">User ID: {selectedAlert.userId}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold">Transaction Details</h4>
                  <div className="space-y-2 p-3 rounded-lg bg-muted/50">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Amount</span>
                      <span className="font-medium">${selectedAlert.amount?.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Location</span>
                      <span className="font-medium">{selectedAlert.location}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">IP Address</span>
                      <span className="font-mono">{selectedAlert.ipAddress}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Risk Assessment */}
              <div className="p-4 rounded-lg bg-destructive/5 border border-destructive/20">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Shield className="h-4 w-4 text-destructive" />
                  Risk Assessment
                </h4>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-destructive">{selectedAlert.riskScore}%</p>
                    <p className="text-xs text-muted-foreground">Risk Score</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{selectedAlert.previousAlerts || 0}</p>
                    <p className="text-xs text-muted-foreground">Previous Alerts</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{selectedAlert.accountAge || "2y"}</p>
                    <p className="text-xs text-muted-foreground">Account Age</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setSelectedAlert(null)}>
              Close
            </Button>
            <Button variant="outline" onClick={() => selectedAlert && handleApprove(selectedAlert)}>
              <CheckCircle className="h-4 w-4 mr-2" />
              Mark as Safe
            </Button>
            <Button variant="destructive" onClick={() => selectedAlert && handleBlock(selectedAlert)}>
              <Ban className="h-4 w-4 mr-2" />
              Block User
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
