"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Users,
  Search,
  MoreHorizontal,
  Eye,
  Ban,
  CheckCircle,
  Mail,
  Shield,
  UserPlus,
  Download,
  Filter,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { DashboardHeader } from "@/components/dashboard/header"
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations"
import { toast } from "sonner"

const mockUsers = [
  {
    id: "USR001",
    name: "John Doe",
    email: "john@example.com",
    avatar: "https://avatar.vercel.sh/john",
    status: "active",
    role: "user",
    balance: 12450.50,
    transactions: 156,
    joinDate: "2024-01-15",
    kycStatus: "verified",
  },
  {
    id: "USR002",
    name: "Sarah Smith",
    email: "sarah@example.com",
    avatar: "https://avatar.vercel.sh/sarah",
    status: "active",
    role: "premium",
    balance: 45230.00,
    transactions: 342,
    joinDate: "2023-08-22",
    kycStatus: "verified",
  },
  {
    id: "USR003",
    name: "Mike Johnson",
    email: "mike@example.com",
    avatar: "https://avatar.vercel.sh/mike",
    status: "suspended",
    role: "user",
    balance: 890.25,
    transactions: 23,
    joinDate: "2024-03-10",
    kycStatus: "pending",
  },
  {
    id: "USR004",
    name: "Emily Brown",
    email: "emily@example.com",
    avatar: "https://avatar.vercel.sh/emily",
    status: "active",
    role: "business",
    balance: 125000.00,
    transactions: 1205,
    joinDate: "2022-11-05",
    kycStatus: "verified",
  },
  {
    id: "USR005",
    name: "Alex Wilson",
    email: "alex@example.com",
    avatar: "https://avatar.vercel.sh/alex",
    status: "pending",
    role: "user",
    balance: 0,
    transactions: 0,
    joinDate: "2024-05-18",
    kycStatus: "pending",
  },
]

export default function AdminUsersPage() {
  const [selectedUser, setSelectedUser] = useState<typeof mockUsers[0] | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterRole, setFilterRole] = useState("all")

  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === "all" || user.status === filterStatus
    const matchesRole = filterRole === "all" || user.role === filterRole
    return matchesSearch && matchesStatus && matchesRole
  })

  const stats = [
    { label: "Total Users", value: "24,521", change: "+12.5%" },
    { label: "Active Users", value: "21,340", change: "+8.2%" },
    { label: "New This Month", value: "1,234", change: "+15.3%" },
    { label: "Premium Users", value: "3,456", change: "+22.1%" },
  ]

  const statusColors = {
    active: "bg-primary/10 text-primary",
    suspended: "bg-destructive/10 text-destructive",
    pending: "bg-yellow-500/10 text-yellow-600",
  }

  const roleColors = {
    user: "bg-muted text-muted-foreground",
    premium: "bg-accent/10 text-accent",
    business: "bg-chart-3/10 text-chart-3",
    admin: "bg-destructive/10 text-destructive",
  }

  return (
    <div className="min-h-screen">
      <DashboardHeader title="User Management" subtitle="Manage and monitor platform users" />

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
                    <Badge variant="outline" className="text-primary">
                      {stat.change}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Users Table */}
        <FadeIn delay={0.2}>
          <Card>
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    All Users
                  </CardTitle>
                  <CardDescription>Manage user accounts and permissions</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                  <Button size="sm">
                    <UserPlus className="h-4 w-4 mr-2" />
                    Add User
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Filters */}
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search users..."
                    className="pl-9"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterRole} onValueChange={setFilterRole}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="user">User</SelectItem>
                    <SelectItem value="premium">Premium</SelectItem>
                    <SelectItem value="business">Business</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Table */}
              <div className="rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Balance</TableHead>
                      <TableHead>Transactions</TableHead>
                      <TableHead>KYC</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => (
                      <TableRow key={user.id} className="cursor-pointer hover:bg-muted/50">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={user.avatar} />
                              <AvatarFallback>{user.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{user.name}</p>
                              <p className="text-sm text-muted-foreground">{user.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={statusColors[user.status as keyof typeof statusColors]}>
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={roleColors[user.role as keyof typeof roleColors]}>
                            {user.role}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">
                          ${user.balance.toLocaleString()}
                        </TableCell>
                        <TableCell>{user.transactions}</TableCell>
                        <TableCell>
                          <Badge variant={user.kycStatus === "verified" ? "default" : "secondary"}>
                            {user.kycStatus}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => setSelectedUser(user)}>
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Mail className="h-4 w-4 mr-2" />
                                Send Email
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Shield className="h-4 w-4 mr-2" />
                                Edit Permissions
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-destructive">
                                <Ban className="h-4 w-4 mr-2" />
                                {user.status === "suspended" ? "Unsuspend" : "Suspend"} User
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      {/* User Details Dialog */}
      <Dialog open={!!selectedUser} onOpenChange={() => setSelectedUser(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>User Details</DialogTitle>
            <DialogDescription>Complete user profile and activity</DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={selectedUser.avatar} />
                  <AvatarFallback className="text-xl">
                    {selectedUser.name.split(" ").map(n => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-semibold">{selectedUser.name}</h3>
                  <p className="text-muted-foreground">{selectedUser.email}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge className={statusColors[selectedUser.status as keyof typeof statusColors]}>
                      {selectedUser.status}
                    </Badge>
                    <Badge variant="outline" className={roleColors[selectedUser.role as keyof typeof roleColors]}>
                      {selectedUser.role}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2 p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">Account Balance</p>
                  <p className="text-2xl font-bold">${selectedUser.balance.toLocaleString()}</p>
                </div>
                <div className="space-y-2 p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">Total Transactions</p>
                  <p className="text-2xl font-bold">{selectedUser.transactions}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">User ID</span>
                  <span className="font-mono">{selectedUser.id}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Join Date</span>
                  <span>{selectedUser.joinDate}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground">KYC Status</span>
                  <Badge variant={selectedUser.kycStatus === "verified" ? "default" : "secondary"}>
                    {selectedUser.kycStatus}
                  </Badge>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1">
                  <Mail className="h-4 w-4 mr-2" />
                  Send Email
                </Button>
                <Button variant="outline" className="flex-1">
                  <Shield className="h-4 w-4 mr-2" />
                  Edit Permissions
                </Button>
                <Button variant="destructive">
                  <Ban className="h-4 w-4 mr-2" />
                  {selectedUser.status === "suspended" ? "Unsuspend" : "Suspend"}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
