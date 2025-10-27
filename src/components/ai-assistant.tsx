'use client'

import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { 
  Bot, 
  User, 
  Send, 
  Lightbulb,
  TrendingUp,
  Shield,
  DollarSign,
  FileText,
  ChevronDown,
  ChevronUp
} from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  category?: 'pricing' | 'compliance' | 'strategy' | 'technical'
}

interface QuickAction {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  prompt: string
  category: 'pricing' | 'compliance' | 'strategy' | 'technical'
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m your AI sales assistant for ElevateIQ. I can help you with component selection, pricing optimization, compliance checks, and sales strategies. How can I assist you today?',
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['pricing'])
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  const quickActions: QuickAction[] = [
    {
      id: '1',
      title: 'Optimize Pricing',
      description: 'Get suggestions for better pricing strategies',
      icon: <DollarSign className="h-4 w-4" />,
      prompt: 'Based on my current quote configuration, can you suggest ways to optimize the pricing strategy?',
      category: 'pricing'
    },
    {
      id: '2',
      title: 'Check Compliance',
      description: 'Verify regulatory compliance for components',
      icon: <Shield className="h-4 w-4" />,
      prompt: 'Are the selected components compliant with local elevator safety regulations for commercial buildings?',
      category: 'compliance'
    },
    {
      id: '3',
      title: 'Sales Strategy',
      description: 'Get negotiation and closing strategies',
      icon: <TrendingUp className="h-4 w-4" />,
      prompt: 'The client thinks our price is 15% too high. What are three effective negotiation strategies I can use?',
      category: 'strategy'
    },
    {
      id: '4',
      title: 'Technical Analysis',
      description: 'Analyze component specifications',
      icon: <FileText className="h-4 w-4" />,
      prompt: 'Is the MRL gearless motor the best choice for a 10-story residential building in terms of long-term reliability?',
      category: 'technical'
    }
  ]

  const categoryColors = {
    pricing: 'bg-green-100 text-green-800 border-green-200',
    compliance: 'bg-blue-100 text-blue-800 border-blue-200',
    strategy: 'bg-purple-100 text-purple-800 border-purple-200',
    technical: 'bg-orange-100 text-orange-800 border-orange-200'
  }

  const sampleResponses: { [key: string]: string } = {
    'pricing': 'Based on your current configuration with a 25% profit margin, you have room to be flexible. Consider: 1) Offering a 5% discount for signing within 10 days, 2) Bundling the 3-year maintenance contract at a reduced rate, 3) Emphasizing the long-term energy savings from the MRL motor to justify the premium pricing.',
    'compliance': 'Your selected components meet all current safety standards. The MRL gearless motor is ASME A17.1 compliant, the stainless steel cabin meets fire safety requirements, and the two-speed doors comply with ADA accessibility standards. All components have the necessary certifications for commercial installations.',
    'strategy': 'Here are three effective strategies: 1) Value Justification - Highlight the 15% energy savings and reduced maintenance costs over 5 years, 2) Phased Approach - Offer a base installation now with premium upgrades as phase 2, 3) Value-Add - Include the first year of maintenance at no additional cost to show goodwill.',
    'technical': 'For a 10-story residential building, the MRL gearless motor is an excellent choice. It offers: 95% energy efficiency compared to 85% for traditional geared motors, 50% less maintenance required, quieter operation (important for residential), and space savings without machine room. The slightly higher upfront cost is recovered within 3-4 years through energy savings.'
  }

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight
    }
  }, [messages])

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const category = Object.keys(sampleResponses).find(key => 
        content.toLowerCase().includes(key)
      ) || 'strategy'

      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: sampleResponses[category] || 'I understand your question. Let me analyze your requirements and provide you with the best recommendation based on your specific project needs and current market conditions.',
        timestamp: new Date(),
        category: category as any
      }

      setMessages(prev => [...prev, aiResponse])
      setIsLoading(false)
    }, 1500)
  }

  const handleQuickAction = (action: QuickAction) => {
    handleSendMessage(action.prompt)
  }

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-3 h-[600px]">
      {/* Chat Area */}
      <Card className="md:col-span-2 flex flex-col">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bot className="h-5 w-5" />
            <span>AI Sales Assistant</span>
          </CardTitle>
          <CardDescription>Your intelligent partner for quotation and sales strategy</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col p-0">
          <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.role === 'assistant' 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {message.role === 'assistant' ? (
                      <Bot className="h-4 w-4" />
                    ) : (
                      <User className="h-4 w-4" />
                    )}
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-medium">
                        {message.role === 'assistant' ? 'AI Assistant' : 'You'}
                      </p>
                      {message.category && (
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${categoryColors[message.category]}`}
                        >
                          {message.category}
                        </Badge>
                      )}
                    </div>
                    <div className="p-3 rounded-lg bg-muted/50">
                      <p className="text-sm">{message.content}</p>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="p-3 rounded-lg bg-muted/50">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
          <Separator />
          <div className="p-4">
            <div className="flex space-x-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask me anything about your quotation..."
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                disabled={isLoading}
              />
              <Button 
                onClick={() => handleSendMessage(inputValue)}
                disabled={isLoading || !inputValue.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions Panel */}
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common AI tasks and suggestions</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 space-y-4">
          {Object.entries(
            quickActions.reduce((acc, action) => {
              if (!acc[action.category]) acc[action.category] = []
              acc[action.category].push(action)
              return acc
            }, {} as { [key: string]: QuickAction[] })
          ).map(([category, actions]) => (
            <div key={category} className="space-y-2">
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-between p-2 h-auto"
                onClick={() => toggleCategory(category)}
              >
                <span className="font-medium capitalize">{category}</span>
                {expandedCategories.includes(category) ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </Button>
              {expandedCategories.includes(category) && (
                <div className="space-y-2 pl-2">
                  {actions.map((action) => (
                    <Button
                      key={action.id}
                      variant="outline"
                      size="sm"
                      className="w-full justify-start h-auto p-3 text-left"
                      onClick={() => handleQuickAction(action)}
                    >
                      <div className="flex items-start space-x-2">
                        <div className="mt-0.5">{action.icon}</div>
                        <div>
                          <p className="text-sm font-medium">{action.title}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {action.description}
                          </p>
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
              )}
            </div>
          ))}

          <Separator />

          <div className="space-y-3">
            <h4 className="text-sm font-medium flex items-center space-x-2">
              <Lightbulb className="h-4 w-4" />
              <span>AI Insights</span>
            </h4>
            <div className="space-y-2">
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-xs font-medium text-blue-900">Pro Tip</p>
                <p className="text-xs text-blue-700 mt-1">
                  Clients who choose 3+ year maintenance contracts have 40% higher satisfaction rates.
                </p>
              </div>
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-xs font-medium text-green-900">Market Insight</p>
                <p className="text-xs text-green-700 mt-1">
                  MRL systems are becoming the standard for buildings 8+ floors due to space efficiency.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}