'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, HelpCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations';
import { cn } from '@/lib/utils';

const plans = [
  {
    name: 'Personal',
    description: 'Perfect for individuals getting started with digital banking.',
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      { text: 'Free account', included: true },
      { text: '3 free transfers/month', included: true },
      { text: 'Virtual debit card', included: true },
      { text: 'Basic analytics', included: true },
      { text: 'Mobile app access', included: true },
      { text: 'Email support', included: true },
      { text: 'Multiple currencies', included: false },
      { text: 'Priority support', included: false },
      { text: 'Custom limits', included: false },
    ],
    cta: 'Get Started Free',
    popular: false,
  },
  {
    name: 'Premium',
    description: 'For power users who need more flexibility and features.',
    monthlyPrice: 9.99,
    yearlyPrice: 99.99,
    features: [
      { text: 'Everything in Personal', included: true },
      { text: 'Unlimited free transfers', included: true },
      { text: 'Physical + virtual cards', included: true },
      { text: 'Advanced analytics', included: true },
      { text: 'Multi-currency accounts', included: true },
      { text: 'Priority support', included: true },
      { text: 'Higher transaction limits', included: true },
      { text: 'Cashback rewards', included: true },
      { text: 'Dedicated manager', included: false },
    ],
    cta: 'Start 30-Day Trial',
    popular: true,
  },
  {
    name: 'Business',
    description: 'Complete solution for businesses of all sizes.',
    monthlyPrice: 29.99,
    yearlyPrice: 299.99,
    features: [
      { text: 'Everything in Premium', included: true },
      { text: 'Team management', included: true },
      { text: 'Expense management', included: true },
      { text: 'Invoicing tools', included: true },
      { text: 'API access', included: true },
      { text: 'Custom integrations', included: true },
      { text: 'Dedicated account manager', included: true },
      { text: 'SLA guarantee', included: true },
      { text: 'Custom reporting', included: true },
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

const comparisonFeatures = [
  { category: 'Account', features: [
    { name: 'Monthly fee', personal: '$0', premium: '$9.99', business: '$29.99' },
    { name: 'Free transfers', personal: '3/month', premium: 'Unlimited', business: 'Unlimited' },
    { name: 'ATM withdrawals', personal: '2/month', premium: 'Unlimited', business: 'Unlimited' },
    { name: 'Currency accounts', personal: '1', premium: 'Up to 10', business: 'Unlimited' },
  ]},
  { category: 'Cards', features: [
    { name: 'Virtual cards', personal: '1', premium: '5', business: 'Unlimited' },
    { name: 'Physical cards', personal: false, premium: '2', business: '10+' },
    { name: 'Cashback', personal: false, premium: '1%', business: '2%' },
  ]},
  { category: 'Support', features: [
    { name: 'Email support', personal: true, premium: true, business: true },
    { name: 'Chat support', personal: false, premium: true, business: true },
    { name: 'Phone support', personal: false, premium: false, business: true },
    { name: 'Dedicated manager', personal: false, premium: false, business: true },
  ]},
];

const faqs = [
  {
    question: 'Can I switch plans anytime?',
    answer: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we will prorate any differences.',
  },
  {
    question: 'Is there a free trial?',
    answer: 'Premium plans come with a 30-day free trial. No credit card required to start.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, debit cards, and bank transfers. For Business plans, we also offer invoicing.',
  },
  {
    question: 'Are there any hidden fees?',
    answer: 'No hidden fees, ever. The price you see is the price you pay. All transaction fees are clearly displayed before you confirm.',
  },
];

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-1/4 top-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -right-1/4 top-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Simple, transparent{' '}
                <span className="text-gradient">pricing</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                Choose the plan that fits your needs. No hidden fees, no surprises.
              </p>

              {/* Billing Toggle */}
              <div className="mt-10 flex items-center justify-center gap-4">
                <span className={cn('text-sm', !isYearly && 'font-semibold')}>Monthly</span>
                <Switch
                  checked={isYearly}
                  onCheckedChange={setIsYearly}
                />
                <span className={cn('text-sm', isYearly && 'font-semibold')}>
                  Yearly
                  <span className="ml-1.5 rounded-full bg-accent/20 px-2 py-0.5 text-xs text-accent">
                    Save 20%
                  </span>
                </span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid gap-8 lg:grid-cols-3">
            {plans.map((plan) => (
              <StaggerItem key={plan.name}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className={cn(
                    'relative rounded-2xl border bg-card p-8',
                    plan.popular
                      ? 'border-primary shadow-lg shadow-primary/10'
                      : 'border-border'
                  )}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="text-center">
                    <h3 className="text-xl font-semibold">{plan.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
                    
                    <div className="mt-6">
                      <span className="text-4xl font-bold">
                        ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                      </span>
                      {plan.monthlyPrice > 0 && (
                        <span className="text-muted-foreground">
                          /{isYearly ? 'year' : 'month'}
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="mt-8 space-y-4">
                    {plan.features.map((feature) => (
                      <li key={feature.text} className="flex items-center gap-3">
                        {feature.included ? (
                          <Check className="h-5 w-5 shrink-0 text-accent" />
                        ) : (
                          <X className="h-5 w-5 shrink-0 text-muted-foreground/50" />
                        )}
                        <span className={cn(
                          'text-sm',
                          !feature.included && 'text-muted-foreground'
                        )}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className="mt-8 w-full"
                    variant={plan.popular ? 'default' : 'outline'}
                    asChild
                  >
                    <Link href="/signup">
                      {plan.cta}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="border-t border-border bg-muted/30 py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Compare Plans
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                See all features side by side.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="mt-12 overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="border-b border-border">
                    <th className="pb-4 text-left font-medium">Features</th>
                    <th className="pb-4 text-center font-medium">Personal</th>
                    <th className="pb-4 text-center font-medium">
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">
                        Premium
                      </span>
                    </th>
                    <th className="pb-4 text-center font-medium">Business</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((category) => (
                    <>
                      <tr key={category.category}>
                        <td
                          colSpan={4}
                          className="pb-2 pt-6 text-sm font-semibold text-muted-foreground"
                        >
                          {category.category}
                        </td>
                      </tr>
                      {category.features.map((feature) => (
                        <tr key={feature.name} className="border-b border-border">
                          <td className="py-4 text-sm">{feature.name}</td>
                          <td className="py-4 text-center text-sm">
                            {typeof feature.personal === 'boolean' ? (
                              feature.personal ? (
                                <Check className="mx-auto h-5 w-5 text-accent" />
                              ) : (
                                <X className="mx-auto h-5 w-5 text-muted-foreground/50" />
                              )
                            ) : (
                              feature.personal
                            )}
                          </td>
                          <td className="py-4 text-center text-sm">
                            {typeof feature.premium === 'boolean' ? (
                              feature.premium ? (
                                <Check className="mx-auto h-5 w-5 text-accent" />
                              ) : (
                                <X className="mx-auto h-5 w-5 text-muted-foreground/50" />
                              )
                            ) : (
                              feature.premium
                            )}
                          </td>
                          <td className="py-4 text-center text-sm">
                            {typeof feature.business === 'boolean' ? (
                              feature.business ? (
                                <Check className="mx-auto h-5 w-5 text-accent" />
                              ) : (
                                <X className="mx-auto h-5 w-5 text-muted-foreground/50" />
                              )
                            ) : (
                              feature.business
                            )}
                          </td>
                        </tr>
                      ))}
                    </>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Pricing FAQs
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Got questions? We have answers.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <StaggerItem key={faq.question}>
                <div className="rounded-xl border border-border bg-card p-6">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h3 className="font-medium">{faq.question}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-muted/30 py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Need a custom solution?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Our enterprise team can create a tailored plan for your organization.
            </p>
            <Button size="lg" className="mt-8" asChild>
              <Link href="/contact">
                Contact Sales
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
