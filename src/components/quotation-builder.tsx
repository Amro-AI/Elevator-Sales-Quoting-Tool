'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  ArrowLeft, 
  ArrowRight, 
  Building2, 
  Users, 
  Calculator,
  CheckCircle,
  Bot,
  Lightbulb
} from 'lucide-react'

interface ProjectSpecs {
  clientName: string
  clientCompany: string
  clientEmail: string
  clientPhone: string
  projectType: string
  buildingType: string
  numFloors: string
  travelHeight: string
  capacity: string
  speed: string
  machineRoom: string
  specialRequirements: string
}

interface Component {
  id: string
  name: string
  category: string
  price: number
  description: string
  quantity: number
}

interface QuoteData {
  projectSpecs: ProjectSpecs
  components: Component[]
  laborCost: number
  contingencyRate: number
  profitMargin: number
  maintenanceContract: string
  warrantyExtension: string
}

export default function QuotationBuilder() {
  const [currentStep, setCurrentStep] = useState(1)
  const [quoteData, setQuoteData] = useState<QuoteData>({
    projectSpecs: {
      clientName: '',
      clientCompany: '',
      clientEmail: '',
      clientPhone: '',
      projectType: '',
      buildingType: '',
      numFloors: '',
      travelHeight: '',
      capacity: '',
      speed: '',
      machineRoom: '',
      specialRequirements: ''
    },
    components: [],
    laborCost: 5000,
    contingencyRate: 10,
    profitMargin: 25,
    maintenanceContract: 'none',
    warrantyExtension: 'none'
  })

  const [aiSuggestions, setAiSuggestions] = useState<string[]>([])

  const steps = [
    { id: 1, title: 'Project Details', icon: Building2 },
    { id: 2, title: 'Component Selection', icon: Calculator },
    { id: 3, title: 'Pricing & Services', icon: Users },
    { id: 4, title: 'Review & Generate', icon: CheckCircle }
  ]

  const mockComponents = [
    { id: '1', name: 'MRL Gearless Motor', category: 'Motor', price: 15000, description: 'High efficiency gearless motor for 8-15 floors', quantity: 1 },
    { id: '2', name: 'Smart Controller X1', category: 'Controller', price: 8500, description: 'Advanced controller with IoT capabilities', quantity: 1 },
    { id: '3', name: 'Stainless Steel Cabin', category: 'Cabin', price: 12000, description: 'Standard stainless steel cabin with LED lighting', quantity: 1 },
    { id: '4', name: 'Two-Speed Sliding Doors', category: 'Doors', price: 6500, description: 'Energy efficient automatic doors', quantity: 2 },
    { id: '5', name: 'Steel Ropes Set', category: 'Ropes', price: 2800, description: 'High tensile steel ropes complete set', quantity: 1 },
  ]

  const handleProjectSpecsChange = (field: keyof ProjectSpecs, value: string) => {
    setQuoteData(prev => ({
      ...prev,
      projectSpecs: {
        ...prev.projectSpecs,
        [field]: value
      }
    }))
  }

  const handleComponentToggle = (component: Component) => {
    setQuoteData(prev => {
      const existingIndex = prev.components.findIndex(c => c.id === component.id)
      if (existingIndex >= 0) {
        return {
          ...prev,
          components: prev.components.filter(c => c.id !== component.id)
        }
      } else {
        return {
          ...prev,
          components: [...prev.components, { ...component, quantity: 1 }]
        }
      }
    })
  }

  const calculateTotal = () => {
    const componentTotal = quoteData.components.reduce((sum, comp) => sum + (comp.price * comp.quantity), 0)
    const subtotal = componentTotal + quoteData.laborCost
    const contingency = subtotal * (quoteData.contingencyRate / 100)
    const totalWithContingency = subtotal + contingency
    const profit = totalWithContingency * (quoteData.profitMargin / 100)
    
    let maintenanceCost = 0
    if (quoteData.maintenanceContract === '1-year') maintenanceCost = 3000
    else if (quoteData.maintenanceContract === '3-year') maintenanceCost = 8000
    else if (quoteData.maintenanceContract === '5-year') maintenanceCost = 12000
    
    let warrantyCost = 0
    if (quoteData.warrantyExtension === '2-year') warrantyCost = 2000
    else if (quoteData.warrantyExtension === '5-year') warrantyCost = 5000
    
    return {
      componentTotal,
      laborCost: quoteData.laborCost,
      contingency,
      profit,
      maintenanceCost,
      warrantyCost,
      total: totalWithContingency + profit + maintenanceCost + warrantyCost
    }
  }

  const generateAISuggestions = () => {
    const suggestions = [
      "Based on a 10-story residential building, consider the MRL gearless motor for better long-term reliability",
      "The selected cabin doors meet all safety compliance requirements for commercial buildings",
      "Your current profit margin of 25% is within the recommended 20-30% range for this project type",
      "Consider offering a 3-year maintenance contract to improve client satisfaction and recurring revenue"
    ]
    setAiSuggestions(suggestions)
  }

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
      if (currentStep === 1) {
        generateAISuggestions()
      }
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const totals = calculateTotal()

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Progress Steps */}
      <Card>
        <CardHeader>
          <CardTitle>Quotation Builder</CardTitle>
          <CardDescription>Create intelligent, data-driven elevator quotations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep >= step.id 
                    ? 'bg-primary text-primary-foreground border-primary' 
                    : 'border-muted-foreground text-muted-foreground'
                }`}>
                  <step.icon className="h-5 w-5" />
                </div>
                <div className="ml-3">
                  <p className={`text-sm font-medium ${
                    currentStep >= step.id ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {step.title}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-4 ${
                    currentStep > step.id ? 'bg-primary' : 'bg-muted'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Step 1: Project Details */}
      {currentStep === 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Building2 className="h-5 w-5" />
              <span>Project & Client Details</span>
            </CardTitle>
            <CardDescription>Enter the basic information about the project and client</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="clientName">Client Name *</Label>
                <Input
                  id="clientName"
                  value={quoteData.projectSpecs.clientName}
                  onChange={(e) => handleProjectSpecsChange('clientName', e.target.value)}
                  placeholder="John Smith"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="clientCompany">Company *</Label>
                <Input
                  id="clientCompany"
                  value={quoteData.projectSpecs.clientCompany}
                  onChange={(e) => handleProjectSpecsChange('clientCompany', e.target.value)}
                  placeholder="Sunrise Apartments"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="clientEmail">Email *</Label>
                <Input
                  id="clientEmail"
                  type="email"
                  value={quoteData.projectSpecs.clientEmail}
                  onChange={(e) => handleProjectSpecsChange('clientEmail', e.target.value)}
                  placeholder="john@sunrise.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="clientPhone">Phone</Label>
                <Input
                  id="clientPhone"
                  value={quoteData.projectSpecs.clientPhone}
                  onChange={(e) => handleProjectSpecsChange('clientPhone', e.target.value)}
                  placeholder="+1 234 567 8900"
                />
              </div>
            </div>

            <Separator />

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="projectType">Project Type *</Label>
                <Select value={quoteData.projectSpecs.projectType} onValueChange={(value) => handleProjectSpecsChange('projectType', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select project type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new-installation">New Installation</SelectItem>
                    <SelectItem value="modernization">Modernization</SelectItem>
                    <SelectItem value="maintenance">Maintenance Contract</SelectItem>
                    <SelectItem value="repair">Repair & Service</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="buildingType">Building Type *</Label>
                <Select value={quoteData.projectSpecs.buildingType} onValueChange={(value) => handleProjectSpecsChange('buildingType', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select building type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="residential">Residential</SelectItem>
                    <SelectItem value="commercial">Commercial Office</SelectItem>
                    <SelectItem value="hospital">Hospital</SelectItem>
                    <SelectItem value="hotel">Hotel</SelectItem>
                    <SelectItem value="retail">Retail/Mall</SelectItem>
                    <SelectItem value="industrial">Industrial</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="numFloors">Number of Floors *</Label>
                <Input
                  id="numFloors"
                  type="number"
                  value={quoteData.projectSpecs.numFloors}
                  onChange={(e) => handleProjectSpecsChange('numFloors', e.target.value)}
                  placeholder="10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="travelHeight">Travel Height (meters) *</Label>
                <Input
                  id="travelHeight"
                  type="number"
                  value={quoteData.projectSpecs.travelHeight}
                  onChange={(e) => handleProjectSpecsChange('travelHeight', e.target.value)}
                  placeholder="30"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="capacity">Capacity (kg) *</Label>
                <Select value={quoteData.projectSpecs.capacity} onValueChange={(value) => handleProjectSpecsChange('capacity', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select capacity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="450">450 kg (6 persons)</SelectItem>
                    <SelectItem value="630">630 kg (8 persons)</SelectItem>
                    <SelectItem value="800">800 kg (10 persons)</SelectItem>
                    <SelectItem value="1000">1000 kg (13 persons)</SelectItem>
                    <SelectItem value="1600">1600 kg (21 persons)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="speed">Speed (m/s) *</Label>
                <Select value={quoteData.projectSpecs.speed} onValueChange={(value) => handleProjectSpecsChange('speed', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select speed" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1.0">1.0 m/s</SelectItem>
                    <SelectItem value="1.6">1.6 m/s</SelectItem>
                    <SelectItem value="2.0">2.0 m/s</SelectItem>
                    <SelectItem value="2.5">2.5 m/s</SelectItem>
                    <SelectItem value="3.0">3.0 m/s</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="machineType">Machine Room Type *</Label>
                <Select value={quoteData.projectSpecs.machineRoom} onValueChange={(value) => handleProjectSpecsChange('machineRoom', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select machine room type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mrl">Machine Room Less (MRL)</SelectItem>
                    <SelectItem value="mr">Machine Room (MR)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="specialRequirements">Special Requirements</Label>
              <Textarea
                id="specialRequirements"
                value={quoteData.projectSpecs.specialRequirements}
                onChange={(e) => handleProjectSpecsChange('specialRequirements', e.target.value)}
                placeholder="Any special requirements or considerations..."
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Component Selection */}
      {currentStep === 2 && (
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calculator className="h-5 w-5" />
                <span>Component Selection</span>
              </CardTitle>
              <CardDescription>AI-powered suggestions and manual component selection</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockComponents.map((component) => {
                  const isSelected = quoteData.components.some(c => c.id === component.id)
                  return (
                    <div key={component.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <h3 className="font-medium">{component.name}</h3>
                            <Badge variant="secondary">{component.category}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{component.description}</p>
                          <p className="text-lg font-semibold mt-2">${component.price.toLocaleString()}</p>
                        </div>
                        <Button
                          variant={isSelected ? "default" : "outline"}
                          onClick={() => handleComponentToggle(component)}
                        >
                          {isSelected ? 'Selected' : 'Select'}
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bot className="h-5 w-5" />
                <span>AI Suggestions</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {aiSuggestions.map((suggestion, index) => (
                  <div key={index} className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <Lightbulb className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-blue-800">{suggestion}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Step 3: Pricing & Services */}
      {currentStep === 3 && (
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>Pricing & Value-Added Services</span>
              </CardTitle>
              <CardDescription>Configure costs, margins, and additional services</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="laborCost">Labor Cost</Label>
                  <Input
                    id="laborCost"
                    type="number"
                    value={quoteData.laborCost}
                    onChange={(e) => setQuoteData(prev => ({ ...prev, laborCost: Number(e.target.value) }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contingency">Contingency Rate (%)</Label>
                  <Input
                    id="contingency"
                    type="number"
                    value={quoteData.contingencyRate}
                    onChange={(e) => setQuoteData(prev => ({ ...prev, contingencyRate: Number(e.target.value) }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="profitMargin">Profit Margin (%)</Label>
                  <Input
                    id="profitMargin"
                    type="number"
                    value={quoteData.profitMargin}
                    onChange={(e) => setQuoteData(prev => ({ ...prev, profitMargin: Number(e.target.value) }))}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-lg font-medium">Value-Added Services</h3>
                <div className="space-y-2">
                  <Label htmlFor="maintenance">Maintenance Contract</Label>
                  <Select value={quoteData.maintenanceContract} onValueChange={(value) => setQuoteData(prev => ({ ...prev, maintenanceContract: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No Maintenance Contract</SelectItem>
                      <SelectItem value="1-year">1 Year - $3,000</SelectItem>
                      <SelectItem value="3-year">3 Years - $8,000</SelectItem>
                      <SelectItem value="5-year">5 Years - $12,000</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="warranty">Warranty Extension</Label>
                  <Select value={quoteData.warrantyExtension} onValueChange={(value) => setQuoteData(prev => ({ ...prev, warrantyExtension: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Standard Warranty</SelectItem>
                      <SelectItem value="2-year">2 Years Extension - $2,000</SelectItem>
                      <SelectItem value="5-year">5 Years Extension - $5,000</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Price Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Components:</span>
                  <span className="font-medium">${totals.componentTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Labor:</span>
                  <span className="font-medium">${totals.laborCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Contingency:</span>
                  <span className="font-medium">${totals.contingency.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Profit Margin:</span>
                  <span className="font-medium">${totals.profit.toLocaleString()}</span>
                </div>
                {totals.maintenanceCost > 0 && (
                  <div className="flex justify-between">
                    <span className="text-sm">Maintenance:</span>
                    <span className="font-medium">${totals.maintenanceCost.toLocaleString()}</span>
                  </div>
                )}
                {totals.warrantyCost > 0 && (
                  <div className="flex justify-between">
                    <span className="text-sm">Warranty:</span>
                    <span className="font-medium">${totals.warrantyCost.toLocaleString()}</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>${totals.total.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Step 4: Review & Generate */}
      {currentStep === 4 && (
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5" />
                <span>Review & Generate</span>
              </CardTitle>
              <CardDescription>Final review and generate your quotation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-3">Project Information</h3>
                <div className="grid gap-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Client:</span>
                    <span>{quoteData.projectSpecs.clientName} - {quoteData.projectSpecs.clientCompany}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Project Type:</span>
                    <span>{quoteData.projectSpecs.projectType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Building:</span>
                    <span>{quoteData.projectSpecs.buildingType} - {quoteData.projectSpecs.numFloors} floors</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Specifications:</span>
                    <span>{quoteData.projectSpecs.capacity}kg, {quoteData.projectSpecs.speed}m/s</span>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-3">Selected Components</h3>
                <div className="space-y-2">
                  {quoteData.components.map((component) => (
                    <div key={component.id} className="flex justify-between text-sm">
                      <span>{component.name}</span>
                      <span>${(component.price * component.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3">
                <Button className="flex-1">
                  Generate PDF Quotation
                </Button>
                <Button variant="outline">
                  Send to Client
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI Final Review</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm font-medium text-green-900">✓ Quote Ready</p>
                  <p className="text-sm text-green-700 mt-1">
                    Your quotation is well-structured with competitive pricing.
                  </p>
                </div>
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm font-medium text-blue-900">💡 Pro Tip</p>
                  <p className="text-sm text-blue-700 mt-1">
                    Highlight the 3-year maintenance contract as a value proposition for long-term reliability.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between">
        <Button 
          variant="outline" 
          onClick={prevStep}
          disabled={currentStep === 1}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>
        <Button 
          onClick={nextStep}
          disabled={currentStep === steps.length}
        >
          {currentStep === steps.length ? 'Generate Quote' : 'Next'}
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}