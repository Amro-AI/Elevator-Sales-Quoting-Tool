import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const userId = searchParams.get('userId')
    
    const quotes = await db.quote.findMany({
      where: {
        ...(status && { status }),
        ...(userId && { userId })
      },
      include: {
        client: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        components: {
          include: {
            component: true
          }
        },
        _count: {
          select: {
            aiConversations: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(quotes)
  } catch (error) {
    console.error('Error fetching quotes:', error)
    return NextResponse.json(
      { error: 'Failed to fetch quotes' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      clientId,
      userId,
      projectType,
      buildingType,
      numFloors,
      travelHeight,
      capacity,
      speed,
      machineRoomType,
      specialRequirements,
      laborCost,
      contingencyRate,
      profitMargin,
      maintenanceContract,
      warrantyExtension,
      components
    } = body

    // Generate quote number
    const quoteCount = await db.quote.count()
    const quoteNumber = `Q-${String(quoteCount + 1).padStart(3, '0')}`

    // Calculate final price
    const componentTotal = components.reduce((sum: number, comp: any) => 
      sum + (comp.price * comp.quantity), 0
    )
    const subtotal = componentTotal + laborCost
    const contingency = subtotal * (contingencyRate / 100)
    const totalWithContingency = subtotal + contingency
    const profit = totalWithContingency * (profitMargin / 100)
    
    let maintenanceCost = 0
    if (maintenanceContract === '1-year') maintenanceCost = 3000
    else if (maintenanceContract === '3-year') maintenanceCost = 8000
    else if (maintenanceContract === '5-year') maintenanceCost = 12000
    
    let warrantyCost = 0
    if (warrantyExtension === '2-year') warrantyCost = 2000
    else if (warrantyExtension === '5-year') warrantyCost = 5000
    
    const finalPrice = totalWithContingency + profit + maintenanceCost + warrantyCost

    // Create quote
    const quote = await db.quote.create({
      data: {
        quoteNumber,
        clientId,
        userId,
        projectType,
        buildingType,
        numFloors: numFloors ? parseInt(numFloors) : null,
        travelHeight: travelHeight ? parseFloat(travelHeight) : null,
        capacity: capacity ? parseInt(capacity) : null,
        speed: speed ? parseFloat(speed) : null,
        machineRoomType,
        specialRequirements,
        laborCost: parseFloat(laborCost),
        contingencyRate: parseFloat(contingencyRate),
        profitMargin: parseFloat(profitMargin),
        maintenanceContract,
        warrantyExtension,
        finalPrice
      }
    })

    // Add components to quote
    if (components && components.length > 0) {
      await Promise.all(
        components.map((comp: any) =>
          db.quoteComponent.create({
            data: {
              quoteId: quote.id,
              componentId: comp.id,
              quantity: comp.quantity,
              priceAtTime: comp.price
            }
          })
        )
      )
    }

    // Return the created quote with relations
    const createdQuote = await db.quote.findUnique({
      where: { id: quote.id },
      include: {
        client: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        components: {
          include: {
            component: true
          }
        }
      }
    })

    return NextResponse.json(createdQuote, { status: 201 })
  } catch (error) {
    console.error('Error creating quote:', error)
    return NextResponse.json(
      { error: 'Failed to create quote' },
      { status: 500 }
    )
  }
}