'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Building2, 
  Calculator, 
  MessageSquare, 
  BarChart3, 
  Plus, 
  TrendingUp,
  Users,
  FileText,
  Bot
} from 'lucide-react'
import QuotationBuilder from '@/components/quotation-builder'
import AIAssistant from '@/components/ai-assistant'

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [showQuotationBuilder, setShowQuotationBuilder] = useState(false)

  const stats = [
    { title: 'Total Quotes', value: '24', change: '+12%', icon: FileText },
    { title: 'Conversion Rate', value: '68%', change: '+5%', icon: TrendingUp },
    { title: 'Pipeline Value', value: '$1.2M', change: '+23%', icon: Calculator },
    { title: 'Active Clients', value: '8', change: '+2', icon: Users },
  ]

  const recentQuotes = [
    { id: 'Q-001', client: 'Sunrise Apartments', value: '$125,000', status: 'Sent', date: '2024-01-15' },
    { id: 'Q-002', client: 'Tech Tower Office', value: '$280,000', status: 'Negotiation', date: '2024-01-14' },
    { id: 'Q-003', client: 'City Hospital', value: '$450,000', status: 'Draft', date: '2024-01-13' },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Building2 className="h-8 w-8 text-primary" />
                <h1 className="text-2xl font-bold">ElevateIQ</h1>
              </div>
              <Badge variant="secondary">AI-Powered</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <MessageSquare className="h-4 w-4 mr-2" />
                AI Assistant
              </Button>
              <Button size="sm" onClick={() => setShowQuotationBuilder(true)}>
                <Plus className="h-4 w-4 mr-2" />
                New Quote
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span>Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="quotes" className="flex items-center space-x-2">
              <Calculator className="h-4 w-4" />
              <span>Quotes</span>
            </TabsTrigger>
            <TabsTrigger value="components" className="flex items-center space-x-2">
              <Building2 className="h-4 w-4" />
              <span>Components</span>
            </TabsTrigger>
            <TabsTrigger value="ai-assistant" className="flex items-center space-x-2">
              <Bot className="h-4 w-4" />
              <span>AI Assistant</span>
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat, index) => (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                    <stat.icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">{stat.change}</span> from last month
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Quotes</CardTitle>
                  <CardDescription>Your latest quotation activities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentQuotes.map((quote) => (
                      <div key={quote.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{quote.client}</p>
                          <p className="text-sm text-muted-foreground">{quote.id} • {quote.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{quote.value}</p>
                          <Badge 
                            variant={quote.status === 'Sent' ? 'default' : quote.status === 'Negotiation' ? 'secondary' : 'outline'}
                          >
                            {quote.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>AI Insights</CardTitle>
                  <CardDescription>Personalized recommendations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-sm font-medium text-blue-900">Optimization Tip</p>
                      <p className="text-sm text-blue-700 mt-1">
                        Consider suggesting the MRL gearless motor for residential projects over 8 floors to improve long-term reliability.
                      </p>
                    </div>
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-sm font-medium text-green-900">Pricing Strategy</p>
                      <p className="text-sm text-green-700 mt-1">
                        Your average profit margin is 22%. Industry benchmark is 18-25% - you're well positioned.
                      </p>
                    </div>
                    <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                      <p className="text-sm font-medium text-amber-900">Follow-up Needed</p>
                      <p className="text-sm text-amber-700 mt-1">
                        Tech Tower Office quote hasn't been opened in 3 days. Consider sending a follow-up.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Quotes Tab */}
          <TabsContent value="quotes" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Quotation Builder</h2>
                <p className="text-muted-foreground">Create intelligent, data-driven elevator quotations</p>
              </div>
              <Button size="lg" onClick={() => setShowQuotationBuilder(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create New Quote
              </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle>Quick Start Wizard</CardTitle>
                  <CardDescription>Follow our guided process to create accurate quotes</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 border rounded-lg hover:bg-accent cursor-pointer transition-colors">
                      <h3 className="font-medium">1. Project Details</h3>
                      <p className="text-sm text-muted-foreground mt-1">Building specs, client info, requirements</p>
                    </div>
                    <div className="p-4 border rounded-lg hover:bg-accent cursor-pointer transition-colors">
                      <h3 className="font-medium">2. Component Selection</h3>
                      <p className="text-sm text-muted-foreground mt-1">AI-powered recommendations and manual selection</p>
                    </div>
                    <div className="p-4 border rounded-lg hover:bg-accent cursor-pointer transition-colors">
                      <h3 className="font-medium">3. Pricing & Services</h3>
                      <p className="text-sm text-muted-foreground mt-1">Cost calculation, margins, add-on services</p>
                    </div>
                    <div className="p-4 border rounded-lg hover:bg-accent cursor-pointer transition-colors">
                      <h3 className="font-medium">4. Review & Generate</h3>
                      <p className="text-sm text-muted-foreground mt-1">AI review, PDF generation, client delivery</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>AI Assistant</CardTitle>
                  <CardDescription>Get help with your quotation</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <Bot className="h-4 w-4 mr-2" />
                      Optimize component selection
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Bot className="h-4 w-4 mr-2" />
                      Check compliance requirements
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Bot className="h-4 w-4 mr-2" />
                      Suggest pricing strategy
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Bot className="h-4 w-4 mr-2" />
                      Generate proposal text
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Components Tab */}
          <TabsContent value="components" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Component Management</h2>
                <p className="text-muted-foreground">Manage your elevator component catalog</p>
              </div>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Component
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Component Catalog</CardTitle>
                <CardDescription>Search and manage all elevator components</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <Building2 className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Component catalog will be available after database setup</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* AI Assistant Tab */}
          <TabsContent value="ai-assistant" className="space-y-6">
            <AIAssistant />
          </TabsContent>
        </Tabs>
      </main>

      {/* Quotation Builder Overlay */}
      {showQuotationBuilder && (
        <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 overflow-y-auto">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold">Create New Quotation</h1>
              <Button variant="outline" onClick={() => setShowQuotationBuilder(false)}>
                Close
              </Button>
            </div>
            <QuotationBuilder />
          </div>
        </div>
      )}
    </div>
  )
}