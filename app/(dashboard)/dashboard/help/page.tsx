"use client"

import { useState } from "react"
import {
  HelpCircle,
  Search,
  MessageCircle,
  Phone,
  Mail,
  FileText,
  ChevronRight,
  ExternalLink,
  BookOpen,
  Video,
  Users,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { DashboardHeader } from "@/components/dashboard/header"
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations"

const faqs = [
  {
    question: "How do I transfer money to another user?",
    answer: "Navigate to the Transfer section, select your recipient from contacts or enter their details, enter the amount, and confirm the transfer. Transfers between FinFlowX users are instant.",
  },
  {
    question: "What are the transfer limits?",
    answer: "Standard accounts have a daily limit of $10,000 and monthly limit of $50,000. Premium accounts have higher limits. You can view your limits in Settings > Account Limits.",
  },
  {
    question: "How do I enable two-factor authentication?",
    answer: "Go to Settings > Security > Two-Factor Authentication. You can set up 2FA using an authenticator app or SMS verification for added security.",
  },
  {
    question: "What currencies are supported?",
    answer: "We support USD, EUR, GBP, and many other major currencies. You can hold multiple currencies in your wallet and convert between them at competitive rates.",
  },
  {
    question: "How do I report a suspicious transaction?",
    answer: "Go to Transactions, find the suspicious transaction, click the menu icon, and select 'Report Issue'. Our fraud team will investigate within 24 hours.",
  },
  {
    question: "Can I cancel a pending transfer?",
    answer: "Pending transfers can be cancelled within 30 minutes of initiation. Go to Transactions, find the pending transfer, and click 'Cancel'. Completed transfers cannot be reversed.",
  },
]

const helpCategories = [
  {
    title: "Getting Started",
    description: "Learn the basics of using FinFlowX",
    icon: BookOpen,
    articles: 12,
  },
  {
    title: "Account & Security",
    description: "Manage your account settings",
    icon: Users,
    articles: 18,
  },
  {
    title: "Payments & Transfers",
    description: "Send and receive money",
    icon: FileText,
    articles: 24,
  },
  {
    title: "Cards",
    description: "Manage your linked cards",
    icon: FileText,
    articles: 8,
  },
]

const contactOptions = [
  {
    title: "Live Chat",
    description: "Chat with our support team",
    icon: MessageCircle,
    action: "Start Chat",
    available: true,
  },
  {
    title: "Phone Support",
    description: "Call us at 1-800-FIN-FLOW",
    icon: Phone,
    action: "Call Now",
    available: true,
  },
  {
    title: "Email Support",
    description: "support@finflowx.com",
    icon: Mail,
    action: "Send Email",
    available: true,
  },
]

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen">
      <DashboardHeader title="Help Center" subtitle="Find answers and get support" />

      <div className="p-6 space-y-6">
        {/* Search */}
        <FadeIn>
          <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <CardContent className="p-8 text-center">
              <HelpCircle className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">How can we help you?</h2>
              <p className="text-muted-foreground mb-6">
                Search our knowledge base or browse categories below
              </p>
              <div className="relative max-w-xl mx-auto">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search for help articles..."
                  className="pl-12 h-12 text-lg"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Help Categories */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Browse by Category</h3>
          <StaggerContainer className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {helpCategories.map((category) => (
              <StaggerItem key={category.title}>
                <Card className="cursor-pointer hover:border-primary/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <category.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h4 className="font-semibold mb-1">{category.title}</h4>
                    <p className="text-sm text-muted-foreground mb-3">{category.description}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">{category.articles} articles</Badge>
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* FAQs */}
          <FadeIn delay={0.2} className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
                <CardDescription>Quick answers to common questions</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {filteredFaqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
                {filteredFaqs.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <HelpCircle className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>No matching questions found</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </FadeIn>

          {/* Contact Options */}
          <FadeIn delay={0.3}>
            <Card>
              <CardHeader>
                <CardTitle>Contact Support</CardTitle>
                <CardDescription>Get in touch with our team</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactOptions.map((option) => (
                  <div
                    key={option.title}
                    className="flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer"
                  >
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <option.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{option.title}</p>
                      <p className="text-sm text-muted-foreground">{option.description}</p>
                    </div>
                    <Button size="sm" variant="outline">
                      {option.action}
                    </Button>
                  </div>
                ))}

                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground text-center mb-3">
                    Support Hours: 24/7
                  </p>
                  <p className="text-xs text-muted-foreground text-center">
                    Average response time: Under 5 minutes
                  </p>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        {/* Video Tutorials */}
        <FadeIn delay={0.4}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Video className="h-5 w-5" />
                Video Tutorials
              </CardTitle>
              <CardDescription>Learn with step-by-step video guides</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  { title: "Getting Started with FinFlowX", duration: "5:32" },
                  { title: "How to Send Money", duration: "3:45" },
                  { title: "Setting Up Security Features", duration: "4:18" },
                ].map((video) => (
                  <div
                    key={video.title}
                    className="group cursor-pointer"
                  >
                    <div className="aspect-video rounded-lg bg-muted flex items-center justify-center mb-3 group-hover:bg-muted/80 transition-colors">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Video className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <p className="font-medium">{video.title}</p>
                    <p className="text-sm text-muted-foreground">{video.duration}</p>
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
