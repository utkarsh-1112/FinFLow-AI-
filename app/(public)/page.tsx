'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Shield,
  Zap,
  Globe,
  CreditCard,
  BarChart3,
  Lock,
  Smartphone,
  Users,
  CheckCircle2,
  Star,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations';

const stats = [
  { value: '2M+', label: 'Active Users' },
  { value: '$50B+', label: 'Transactions Processed' },
  { value: '99.99%', label: 'Uptime' },
  { value: '150+', label: 'Countries' },
];

const features = [
  {
    icon: Zap,
    title: 'Instant Transfers',
    description: 'Send money anywhere in the world in seconds, not days. Real-time processing with competitive rates.',
  },
  {
    icon: Shield,
    title: 'Bank-Grade Security',
    description: 'Your funds are protected with military-grade encryption and multi-factor authentication.',
  },
  {
    icon: Globe,
    title: 'Global Coverage',
    description: 'Access your money from anywhere. We support 150+ countries and 50+ currencies.',
  },
  {
    icon: CreditCard,
    title: 'Virtual & Physical Cards',
    description: 'Get instant virtual cards or order physical cards delivered to your doorstep.',
  },
  {
    icon: BarChart3,
    title: 'Smart Analytics',
    description: 'Understand your spending with AI-powered insights and personalized recommendations.',
  },
  {
    icon: Lock,
    title: 'Privacy First',
    description: 'Your data belongs to you. We never sell your information to third parties.',
  },
];

const testimonials = [
  {
    content: "FinFlowX has completely transformed how I manage my finances. The instant transfers and analytics are game-changing.",
    author: 'Sarah Chen',
    role: 'Startup Founder',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    rating: 5,
  },
  {
    content: "Finally, a banking app that understands modern needs. The security features give me peace of mind with every transaction.",
    author: 'Michael Roberts',
    role: 'Software Engineer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    rating: 5,
  },
  {
    content: "The best fintech app I have ever used. International transfers are now a breeze and the fees are incredibly low.",
    author: 'Emily Rodriguez',
    role: 'Digital Nomad',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    rating: 5,
  },
];

const faqs = [
  {
    question: 'How do I get started with FinFlowX?',
    answer: 'Simply download our app or sign up on our website. Complete the quick verification process, and you can start using FinFlowX within minutes.',
  },
  {
    question: 'Is my money safe with FinFlowX?',
    answer: 'Absolutely. We use bank-grade security measures including 256-bit encryption, and your funds are held in regulated financial institutions. We are also fully licensed and insured.',
  },
  {
    question: 'What are the fees for international transfers?',
    answer: 'We charge a flat fee starting at just $0.99 for international transfers, with real mid-market exchange rates. No hidden fees, ever.',
  },
  {
    question: 'Can I use FinFlowX for business?',
    answer: 'Yes! We offer dedicated business accounts with features like multi-user access, expense management, invoicing, and detailed analytics.',
  },
  {
    question: 'How fast are transfers?',
    answer: 'Most domestic transfers are instant. International transfers typically complete within minutes to a few hours, depending on the destination.',
  },
];

export default function LandingPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen pt-20">
        {/* Background Effects */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-1/4 top-0 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -right-1/4 top-1/4 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <FadeIn direction="right">
              <div className="text-center lg:text-left">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  Trusted by 2M+ users worldwide
                </motion.div>

                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                  <span className="text-balance">Banking Reimagined for the</span>{' '}
                  <span className="text-gradient">Digital Age</span>
                </h1>

                <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-muted-foreground lg:mx-0">
                  Experience seamless money management with instant transfers, 
                  smart analytics, and bank-grade security. Your finances, 
                  simplified.
                </p>

                <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                  <Button size="lg" className="w-full sm:w-auto" asChild>
                    <Link href="/signup">
                      Get Started Free
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                    <Link href="/demo">
                      Watch Demo
                    </Link>
                  </Button>
                </div>

                <div className="mt-10 flex items-center justify-center gap-8 lg:justify-start">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className="h-10 w-10 overflow-hidden rounded-full border-2 border-background"
                      >
                        <img
                          src={`https://images.unsplash.com/photo-${1500000000000 + i * 10000000}?w=100&h=100&fit=crop&crop=face`}
                          alt=""
                          className="h-full w-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`;
                          }}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">4.9/5</span> from 10k+ reviews
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Dashboard Preview */}
            <FadeIn direction="left" delay={0.2}>
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-primary/20 to-accent/20 blur-2xl" />
                <div className="glass-strong relative rounded-2xl p-2">
                  <div className="overflow-hidden rounded-xl bg-card">
                    <DashboardPreview />
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-muted/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <FadeIn key={stat.label} delay={index * 0.1}>
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Everything you need to manage your money
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Powerful features designed to give you complete control over your finances.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <StaggerItem key={feature.title}>
                <div className="group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
                  <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* App Preview Section */}
      <section className="relative overflow-hidden bg-muted/30 py-20 lg:py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <FadeIn direction="right">
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Banking at your fingertips
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Download our mobile app and take control of your finances anywhere, anytime.
                </p>

                <ul className="mt-8 space-y-4">
                  {[
                    'Instant notifications for all transactions',
                    'Biometric authentication for secure access',
                    'Quick transfers with saved beneficiaries',
                    'Real-time spending insights and budgets',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Button variant="outline" className="gap-2">
                    <Smartphone className="h-4 w-4" />
                    Download for iOS
                  </Button>
                  <Button variant="outline" className="gap-2">
                    <Smartphone className="h-4 w-4" />
                    Download for Android
                  </Button>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.2}>
              <div className="relative mx-auto max-w-sm">
                <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl" />
                <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-foreground/10 bg-card shadow-2xl">
                  <MobileAppPreview />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <FadeIn direction="right">
              <div className="relative mx-auto max-w-md lg:mx-0">
                <div className="glass-strong rounded-2xl p-8">
                  <div className="mb-6 flex items-center justify-center">
                    <div className="relative">
                      <div className="absolute -inset-4 animate-pulse rounded-full bg-accent/20" />
                      <div className="relative rounded-full bg-accent/10 p-6">
                        <Shield className="h-12 w-12 text-accent" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {[
                      { label: 'Encryption', value: '256-bit AES' },
                      { label: 'Authentication', value: 'Multi-Factor' },
                      { label: 'Compliance', value: 'PCI DSS Level 1' },
                      { label: 'Monitoring', value: '24/7 Fraud Detection' },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between rounded-lg bg-muted/50 px-4 py-3">
                        <span className="text-sm text-muted-foreground">{item.label}</span>
                        <span className="text-sm font-medium text-accent">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.2}>
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Your security is our top priority
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  We employ the most advanced security measures to ensure your money and data are always protected.
                </p>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  {[
                    {
                      icon: Lock,
                      title: 'End-to-End Encryption',
                      description: 'All data is encrypted in transit and at rest',
                    },
                    {
                      icon: Shield,
                      title: 'Fraud Protection',
                      description: 'AI-powered fraud detection and prevention',
                    },
                    {
                      icon: Users,
                      title: 'Account Protection',
                      description: 'Instant freeze and transaction limits',
                    },
                    {
                      icon: Smartphone,
                      title: 'Device Security',
                      description: 'Trusted device management and alerts',
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <div className="shrink-0 rounded-lg bg-primary/10 p-2">
                        <item.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium">{item.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-muted/30 py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Loved by thousands of users
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                See what our customers have to say about their experience with FinFlowX.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <StaggerItem key={testimonial.author}>
                <div className="rounded-2xl border border-border bg-card p-6">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                    ))}
                  </div>
                  <p className="mt-4 text-muted-foreground">{testimonial.content}</p>
                  <div className="mt-6 flex items-center gap-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.author}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Frequently asked questions
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Everything you need to know about FinFlowX.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <StaggerItem key={faq.question}>
                <details className="group rounded-xl border border-border bg-card">
                  <summary className="flex cursor-pointer items-center justify-between p-6">
                    <span className="font-medium">{faq.question}</span>
                    <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-90" />
                  </summary>
                  <div className="border-t border-border px-6 py-4">
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>
                </details>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Ready to transform your banking experience?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Join millions of users who have already made the switch. Sign up today and get your first transfer free.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" asChild>
                <Link href="/signup">
                  Create Free Account
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact">Contact Sales</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

// Dashboard Preview Component
function DashboardPreview() {
  return (
    <div className="p-4">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-primary/20" />
          <div>
            <div className="h-3 w-20 rounded bg-muted" />
            <div className="mt-1 h-2 w-16 rounded bg-muted" />
          </div>
        </div>
        <div className="flex gap-2">
          <div className="h-8 w-8 rounded-lg bg-muted" />
          <div className="h-8 w-8 rounded-lg bg-muted" />
        </div>
      </div>

      {/* Balance Card */}
      <div className="mb-4 rounded-xl bg-gradient-to-br from-primary to-primary/80 p-4 text-primary-foreground">
        <p className="text-xs opacity-80">Total Balance</p>
        <p className="mt-1 text-2xl font-bold">$24,567.89</p>
        <div className="mt-3 flex gap-2">
          <div className="rounded-lg bg-white/20 px-3 py-1.5 text-xs">Send</div>
          <div className="rounded-lg bg-white/20 px-3 py-1.5 text-xs">Request</div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mb-4 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-muted/50 p-3">
          <p className="text-xs text-muted-foreground">Income</p>
          <p className="font-semibold text-accent">+$8,500</p>
        </div>
        <div className="rounded-lg bg-muted/50 p-3">
          <p className="text-xs text-muted-foreground">Expenses</p>
          <p className="font-semibold text-destructive">-$3,245</p>
        </div>
      </div>

      {/* Transactions */}
      <div className="space-y-2">
        <p className="text-xs font-medium">Recent Transactions</p>
        {[
          { name: 'Apple Store', amount: '-$156.99', icon: '🍎' },
          { name: 'Salary', amount: '+$8,500', icon: '💰' },
          { name: 'Netflix', amount: '-$14.99', icon: '🎬' },
        ].map((tx) => (
          <div key={tx.name} className="flex items-center justify-between rounded-lg bg-muted/30 p-2">
            <div className="flex items-center gap-2">
              <span className="text-sm">{tx.icon}</span>
              <span className="text-xs">{tx.name}</span>
            </div>
            <span className={`text-xs font-medium ${tx.amount.startsWith('+') ? 'text-accent' : ''}`}>
              {tx.amount}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Mobile App Preview Component
function MobileAppPreview() {
  return (
    <div className="aspect-[9/19] bg-background p-4">
      {/* Status Bar */}
      <div className="mb-4 flex items-center justify-between text-xs">
        <span>9:41</span>
        <div className="flex gap-1">
          <div className="h-2 w-4 rounded-sm bg-foreground/50" />
          <div className="h-2 w-2 rounded-full bg-foreground/50" />
          <div className="h-2 w-4 rounded-sm bg-foreground/50" />
        </div>
      </div>

      {/* Content */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-primary/20" />
          <div>
            <p className="text-xs text-muted-foreground">Good morning</p>
            <p className="text-sm font-semibold">Alex Morgan</p>
          </div>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-primary to-accent p-4 text-primary-foreground">
          <p className="text-xs opacity-80">Available Balance</p>
          <p className="mt-1 text-xl font-bold">$24,567.89</p>
          <p className="mt-2 text-xs">**** **** **** 4521</p>
        </div>

        <div className="flex justify-between">
          {['Send', 'Request', 'Cards', 'More'].map((action) => (
            <div key={action} className="flex flex-col items-center gap-1">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                <div className="h-4 w-4 rounded bg-muted-foreground/30" />
              </div>
              <span className="text-xs text-muted-foreground">{action}</span>
            </div>
          ))}
        </div>

        <div>
          <p className="mb-2 text-xs font-medium">Recent Activity</p>
          <div className="space-y-2">
            {[
              { name: 'Sarah Wilson', type: 'Sent', amount: '-$500' },
              { name: 'TechCorp', type: 'Received', amount: '+$8,500' },
            ].map((item) => (
              <div key={item.name} className="flex items-center justify-between rounded-lg bg-muted/50 p-2">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-muted" />
                  <div>
                    <p className="text-xs font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.type}</p>
                  </div>
                </div>
                <span className={`text-xs font-medium ${item.amount.startsWith('+') ? 'text-accent' : ''}`}>
                  {item.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
