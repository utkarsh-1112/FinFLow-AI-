'use client';

import { motion } from 'framer-motion';
import { 
  Target, 
  Heart, 
  Users, 
  Globe, 
  Award,
  TrendingUp,
  Linkedin,
  Twitter,
} from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations';

const values = [
  {
    icon: Target,
    title: 'Mission-Driven',
    description: 'We are committed to making financial services accessible to everyone, everywhere.',
  },
  {
    icon: Heart,
    title: 'Customer First',
    description: 'Every decision we make is guided by what is best for our customers.',
  },
  {
    icon: Users,
    title: 'Inclusive',
    description: 'We believe in creating products that work for people of all backgrounds.',
  },
  {
    icon: Globe,
    title: 'Global Mindset',
    description: 'We think globally and act locally to serve diverse communities.',
  },
];

const milestones = [
  { year: '2019', title: 'Founded', description: 'FinFlowX was founded with a vision to democratize banking.' },
  { year: '2020', title: '100K Users', description: 'Reached our first 100,000 users milestone.' },
  { year: '2021', title: 'Series B', description: 'Raised $50M to expand globally.' },
  { year: '2022', title: '1M Users', description: 'Celebrated 1 million active users worldwide.' },
  { year: '2023', title: 'Global Launch', description: 'Expanded to 150+ countries.' },
  { year: '2024', title: '2M+ Users', description: 'Now serving over 2 million customers.' },
];

const team = [
  {
    name: 'Alexandra Chen',
    role: 'CEO & Co-Founder',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Marcus Williams',
    role: 'CTO & Co-Founder',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Sarah Johnson',
    role: 'CFO',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'David Park',
    role: 'VP of Engineering',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Emily Rodriguez',
    role: 'VP of Design',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'James Thompson',
    role: 'VP of Operations',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
    linkedin: '#',
    twitter: '#',
  },
];

const stats = [
  { value: '2M+', label: 'Active Users' },
  { value: '150+', label: 'Countries' },
  { value: '$50B+', label: 'Processed' },
  { value: '500+', label: 'Team Members' },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-1/4 top-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Building the future of{' '}
                <span className="text-gradient">finance</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                We are on a mission to make financial services more accessible, 
                transparent, and fair for everyone. Our team of passionate innovators 
                is reimagining what banking can be.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <FadeIn key={stat.label} delay={index * 0.1}>
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary sm:text-4xl">{stat.value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <FadeIn direction="right">
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Story</h2>
                <div className="mt-6 space-y-4 text-muted-foreground">
                  <p>
                    FinFlowX was born from a simple observation: traditional banking 
                    was not designed for the digital age. Founded in 2019 by Alexandra 
                    Chen and Marcus Williams, we set out to build a platform that puts 
                    users first.
                  </p>
                  <p>
                    What started as a small team with a big dream has grown into a 
                    global company serving millions of customers across 150+ countries. 
                    Our journey has been fueled by our commitment to innovation and 
                    our belief that everyone deserves access to world-class financial tools.
                  </p>
                  <p>
                    Today, we continue to push boundaries, launching new features and 
                    expanding to new markets. But our core mission remains the same: 
                    to empower people to take control of their financial lives.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.2}>
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-primary/20 to-accent/20 blur-2xl" />
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                    alt="FinFlowX Team"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-muted/30 py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Values</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                These principles guide everything we do at FinFlowX.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <StaggerItem key={value.title}>
                <div className="rounded-2xl border border-border bg-card p-6 text-center">
                  <div className="mx-auto mb-4 inline-flex rounded-xl bg-primary/10 p-3">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">{value.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Journey</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Key milestones in our growth story.
              </p>
            </div>
          </FadeIn>

          <div className="relative mt-16">
            <div className="absolute left-1/2 hidden h-full w-px -translate-x-1/2 bg-border lg:block" />
            
            <div className="space-y-8 lg:space-y-0">
              {milestones.map((milestone, index) => (
                <FadeIn key={milestone.year} delay={index * 0.1}>
                  <div className={`relative lg:flex ${index % 2 === 0 ? 'lg:justify-start' : 'lg:justify-end'}`}>
                    <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                      <div className={`rounded-2xl border border-border bg-card p-6 ${index % 2 === 0 ? 'lg:text-right' : ''}`}>
                        <div className={`mb-2 flex items-center gap-2 ${index % 2 === 0 ? 'lg:justify-end' : ''}`}>
                          <TrendingUp className="h-4 w-4 text-primary" />
                          <span className="text-sm font-semibold text-primary">{milestone.year}</span>
                        </div>
                        <h3 className="text-lg font-semibold">{milestone.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{milestone.description}</p>
                      </div>
                    </div>
                    <div className="absolute left-1/2 top-6 hidden h-4 w-4 -translate-x-1/2 rounded-full border-4 border-background bg-primary lg:block" />
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-muted/30 py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Meet Our Leadership</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                The talented people behind FinFlowX.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <StaggerItem key={member.name}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="group overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                    <div className="mt-4 flex gap-2">
                      <a
                        href={member.linkedin}
                        className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                      <a
                        href={member.twitter}
                        className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        <Twitter className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Recognition & Awards
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                We are honored to be recognized by industry leaders.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              'Best Fintech Startup 2023',
              'Forbes Fintech 50',
              'Product of the Year',
              'Best Mobile Banking App',
            ].map((award) => (
              <StaggerItem key={award}>
                <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                  <Award className="h-8 w-8 shrink-0 text-warning" />
                  <span className="text-sm font-medium">{award}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  );
}
