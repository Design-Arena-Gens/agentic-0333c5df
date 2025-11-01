'use client';

import { Brain, BookOpen, Trophy, Users, Sparkles, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Brain className="w-8 h-8 text-primary-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent">
                ThinkLearn
              </span>
            </div>
            <div className="hidden md:flex gap-6 items-center">
              <Link href="#features" className="text-gray-700 hover:text-primary-600 transition">Features</Link>
              <Link href="#worksheets" className="text-gray-700 hover:text-primary-600 transition">Worksheets</Link>
              <Link href="#pricing" className="text-gray-700 hover:text-primary-600 transition">Pricing</Link>
              <Link href="/dashboard" className="btn-primary">Get Started</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold">
              <Sparkles className="w-4 h-4" />
              Critical Thinking First
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Homeschooling
              <span className="bg-gradient-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent"> Reimagined</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Interactive worksheets that don't just teach answers — they teach how to think.
              Build problem-solving skills, creativity, and curiosity in your homeschool journey.
            </p>
            <div className="flex gap-4">
              <Link href="/dashboard" className="btn-primary inline-flex items-center gap-2">
                Start Learning <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="#worksheets" className="btn-secondary">
                Explore Worksheets
              </Link>
            </div>
          </div>
          <div className="relative animate-slide-up">
            <div className="card interactive-glow space-y-4">
              <div className="flex items-center gap-3 pb-4 border-b">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-indigo-500 rounded-lg flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Critical Thinking Challenge</h3>
                  <p className="text-sm text-gray-500">Grade 5 - Logic & Reasoning</p>
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-gray-700">If all Bloops are Razzies and all Razzies are Lazzies, what can we conclude?</p>
                <div className="space-y-2">
                  {['All Bloops are Lazzies', 'Some Lazzies are Bloops', 'All Lazzies are Bloops', 'No conclusion possible'].map((option, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 border-2 border-gray-200 rounded-lg hover:border-primary-400 cursor-pointer transition">
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                      <span className="text-sm text-gray-700">{option}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white/50 backdrop-blur py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why ThinkLearn is Different</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We focus on developing thinking skills, not just memorization
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: 'Critical Thinking Focus',
                description: 'Every worksheet is designed to challenge students to analyze, evaluate, and create — not just recall facts.',
                color: 'from-purple-500 to-indigo-500'
              },
              {
                icon: BookOpen,
                title: 'Interactive Worksheets',
                description: 'Immediate feedback, adaptive difficulty, and engaging formats that keep students motivated.',
                color: 'from-primary-500 to-cyan-500'
              },
              {
                icon: Trophy,
                title: 'Progress Tracking',
                description: 'Detailed insights into your child\'s development across different thinking skills and subjects.',
                color: 'from-amber-500 to-orange-500'
              },
              {
                icon: Users,
                title: 'Multi-Grade Support',
                description: 'Comprehensive curriculum from K-12 with age-appropriate challenges and complexity.',
                color: 'from-green-500 to-emerald-500'
              },
              {
                icon: Sparkles,
                title: 'Adaptive Learning',
                description: 'AI-powered system that adjusts to your child\'s pace and provides personalized challenges.',
                color: 'from-pink-500 to-rose-500'
              },
              {
                icon: CheckCircle,
                title: 'Standards-Aligned',
                description: 'All content aligns with national education standards while emphasizing higher-order thinking.',
                color: 'from-blue-500 to-indigo-500'
              }
            ].map((feature, i) => (
              <div key={i} className="card group hover:scale-105 transition-transform duration-300">
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Worksheets Preview Section */}
      <section id="worksheets" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Interactive Worksheet Library</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our diverse collection of thinking-focused activities
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Logic Puzzles', grade: 'Grades 3-5', count: 45, color: 'purple' },
            { title: 'Scientific Method', grade: 'Grades 6-8', count: 38, color: 'blue' },
            { title: 'Creative Writing', grade: 'Grades 4-7', count: 52, color: 'pink' },
            { title: 'Math Reasoning', grade: 'Grades 5-9', count: 67, color: 'green' },
            { title: 'Historical Analysis', grade: 'Grades 7-10', count: 41, color: 'amber' },
            { title: 'Debate & Argumentation', grade: 'Grades 8-12', count: 33, color: 'indigo' }
          ].map((worksheet, i) => (
            <Link href="/dashboard" key={i} className="card group cursor-pointer hover:scale-105 transition-all">
              <div className={`w-full h-32 bg-gradient-to-br from-${worksheet.color}-400 to-${worksheet.color}-600 rounded-lg mb-4 flex items-center justify-center`}>
                <BookOpen className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition">
                {worksheet.title}
              </h3>
              <div className="flex justify-between items-center text-sm text-gray-600">
                <span>{worksheet.grade}</span>
                <span>{worksheet.count} worksheets</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-white/50 backdrop-blur py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose the plan that works best for your family
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: 'Starter',
                price: 19,
                period: 'month',
                description: 'Perfect for trying out our platform',
                features: [
                  'Access to 100+ worksheets',
                  '1 student account',
                  'Basic progress tracking',
                  'Email support',
                  'Monthly new content'
                ]
              },
              {
                name: 'Family',
                price: 39,
                period: 'month',
                description: 'Most popular for homeschool families',
                features: [
                  'Unlimited worksheet access',
                  'Up to 4 student accounts',
                  'Advanced analytics',
                  'Priority support',
                  'Downloadable worksheets',
                  'Custom learning paths'
                ],
                popular: true
              },
              {
                name: 'Co-op',
                price: 99,
                period: 'month',
                description: 'For homeschool groups & co-ops',
                features: [
                  'Everything in Family',
                  'Up to 15 student accounts',
                  'Group management tools',
                  'Dedicated support',
                  'Custom content requests',
                  'Bulk discounts available'
                ]
              }
            ].map((plan, i) => (
              <div
                key={i}
                className={`card relative ${plan.popular ? 'ring-4 ring-primary-500 scale-105' : ''} cursor-pointer transition-all ${selectedPlan === plan.name ? 'interactive-glow' : ''}`}
                onClick={() => setSelectedPlan(plan.name)}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-600 to-indigo-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-bold text-gray-900">${plan.price}</span>
                    <span className="text-gray-600">/{plan.period}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/dashboard" className={`w-full block text-center ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}>
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="card bg-gradient-to-r from-primary-600 to-indigo-600 text-white text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Homeschool?</h2>
            <p className="text-xl mb-8 text-primary-50">
              Join thousands of families who are building critical thinkers with ThinkLearn
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/dashboard" className="px-8 py-4 bg-white text-primary-700 rounded-lg font-semibold text-lg hover:bg-primary-50 transition-all transform hover:scale-105">
                Start Free Trial
              </Link>
              <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold text-lg hover:bg-white/10 transition-all">
                View Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Brain className="w-6 h-6 text-primary-400" />
                <span className="text-xl font-bold text-white">ThinkLearn</span>
              </div>
              <p className="text-sm text-gray-400">
                Empowering homeschool families with critical thinking education.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#features" className="hover:text-primary-400 transition">Features</Link></li>
                <li><Link href="#worksheets" className="hover:text-primary-400 transition">Worksheets</Link></li>
                <li><Link href="#pricing" className="hover:text-primary-400 transition">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-primary-400 transition">About Us</Link></li>
                <li><Link href="#" className="hover:text-primary-400 transition">Blog</Link></li>
                <li><Link href="#" className="hover:text-primary-400 transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-primary-400 transition">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-primary-400 transition">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 ThinkLearn. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
