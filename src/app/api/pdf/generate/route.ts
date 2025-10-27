import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { quoteId } = body

    // Fetch quote with all related data
    const quote = await db.quote.findUnique({
      where: { id: quoteId },
      include: {
        client: true,
        user: {
          select: {
            name: true,
            email: true,
            phone: true
          }
        },
        components: {
          include: {
            component: true
          }
        }
      }
    })

    if (!quote) {
      return NextResponse.json(
        { error: 'Quote not found' },
        { status: 404 }
      )
    }

    // Generate HTML content for PDF
    const htmlContent = generateQuoteHTML(quote)

    // For now, return the HTML content (in production, you'd use a PDF library)
    return NextResponse.json({
      success: true,
      html: htmlContent,
      quoteNumber: quote.quoteNumber,
      message: 'PDF content generated successfully'
    })

  } catch (error) {
    console.error('Error generating PDF:', error)
    return NextResponse.json(
      { error: 'Failed to generate PDF' },
      { status: 500 }
    )
  }
}

function generateQuoteHTML(quote: any): string {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  // Calculate totals
  const componentTotal = quote.components.reduce((sum: number, qc: any) => 
    sum + (qc.priceAtTime * qc.quantity), 0
  )
  const subtotal = componentTotal + quote.laborCost
  const contingency = subtotal * (quote.contingencyRate / 100)
  const totalWithContingency = subtotal + contingency
  const profit = totalWithContingency * (quote.profitMargin / 100)
  
  let maintenanceCost = 0
  if (quote.maintenanceContract === '1-year') maintenanceCost = 3000
  else if (quote.maintenanceContract === '3-year') maintenanceCost = 8000
  else if (quote.maintenanceContract === '5-year') maintenanceCost = 12000
  
  let warrantyCost = 0
  if (quote.warrantyExtension === '2-year') warrantyCost = 2000
  else if (quote.warrantyExtension === '5-year') warrantyCost = 5000

  const total = totalWithContingency + profit + maintenanceCost + warrantyCost

  return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Elevator Quotation - ${quote.quoteNumber}</title>
    <style>
        body { 
            font-family: Arial, sans-serif; 
            margin: 0; 
            padding: 20px; 
            color: #333;
            line-height: 1.6;
        }
        .header { 
            border-bottom: 2px solid #2563eb; 
            padding-bottom: 20px; 
            margin-bottom: 30px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .logo { 
            font-size: 24px; 
            font-weight: bold; 
            color: #2563eb;
        }
        .quote-info { 
            text-align: right; 
        }
        .section { 
            margin-bottom: 30px; 
        }
        .section-title { 
            font-size: 18px; 
            font-weight: bold; 
            margin-bottom: 15px;
            color: #1f2937;
            border-bottom: 1px solid #e5e7eb;
            padding-bottom: 5px;
        }
        .info-grid { 
            display: grid; 
            grid-template-columns: 1fr 1fr; 
            gap: 20px; 
            margin-bottom: 20px;
        }
        .info-item { 
            margin-bottom: 10px; 
        }
        .info-label { 
            font-weight: bold; 
            color: #6b7280;
            font-size: 14px;
        }
        table { 
            width: 100%; 
            border-collapse: collapse; 
            margin-bottom: 20px;
        }
        th, td { 
            border: 1px solid #e5e7eb; 
            padding: 12px; 
            text-align: left; 
        }
        th { 
            background-color: #f9fafb; 
            font-weight: bold;
        }
        .total-section { 
            margin-top: 20px; 
            text-align: right;
        }
        .total-row { 
            display: flex; 
            justify-content: space-between; 
            margin-bottom: 8px;
        }
        .total-label { 
            font-weight: bold; 
        }
        .grand-total { 
            font-size: 18px; 
            font-weight: bold; 
            color: #2563eb;
            border-top: 2px solid #2563eb;
            padding-top: 10px;
            margin-top: 10px;
        }
        .footer { 
            margin-top: 40px; 
            padding-top: 20px; 
            border-top: 1px solid #e5e7eb; 
            font-size: 12px; 
            color: #6b7280;
            text-align: center;
        }
        .terms { 
            margin-top: 30px; 
            font-size: 12px; 
            color: #6b7280;
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="logo">ElevateIQ</div>
        <div class="quote-info">
            <strong>Quotation #${quote.quoteNumber}</strong><br>
            Date: ${formatDate(quote.createdAt)}<br>
            Status: ${quote.status.toUpperCase()}
        </div>
    </div>

    <div class="section">
        <div class="section-title">Client Information</div>
        <div class="info-grid">
            <div>
                <div class="info-item">
                    <span class="info-label">Client Name:</span> ${quote.client.name}
                </div>
                <div class="info-item">
                    <span class="info-label">Company:</span> ${quote.client.company}
                </div>
                <div class="info-item">
                    <span class="info-label">Email:</span> ${quote.client.email || 'N/A'}
                </div>
            </div>
            <div>
                <div class="info-item">
                    <span class="info-label">Phone:</span> ${quote.client.phone || 'N/A'}
                </div>
                <div class="info-item">
                    <span class="info-label">Address:</span> ${quote.client.address || 'N/A'}
                </div>
                <div class="info-item">
                    <span class="info-label">Sales Rep:</span> ${quote.user.name}
                </div>
            </div>
        </div>
    </div>

    <div class="section">
        <div class="section-title">Project Specifications</div>
        <div class="info-grid">
            <div>
                <div class="info-item">
                    <span class="info-label">Project Type:</span> ${quote.projectType.replace('-', ' ').toUpperCase()}
                </div>
                <div class="info-item">
                    <span class="info-label">Building Type:</span> ${quote.buildingType.charAt(0).toUpperCase() + quote.buildingType.slice(1)}
                </div>
                <div class="info-item">
                    <span class="info-label">Number of Floors:</span> ${quote.numFloors || 'N/A'}
                </div>
                <div class="info-item">
                    <span class="info-label">Travel Height:</span> ${quote.travelHeight ? `${quote.travelHeight} meters` : 'N/A'}
                </div>
            </div>
            <div>
                <div class="info-item">
                    <span class="info-label">Capacity:</span> ${quote.capacity ? `${quote.capacity} kg` : 'N/A'}
                </div>
                <div class="info-item">
                    <span class="info-label">Speed:</span> ${quote.speed ? `${quote.speed} m/s` : 'N/A'}
                </div>
                <div class="info-item">
                    <span class="info-label">Machine Room:</span> ${quote.machineRoomType?.toUpperCase() || 'N/A'}
                </div>
                <div class="info-item">
                    <span class="info-label">Special Requirements:</span> ${quote.specialRequirements || 'None'}
                </div>
            </div>
        </div>
    </div>

    <div class="section">
        <div class="section-title">Components & Pricing</div>
        <table>
            <thead>
                <tr>
                    <th>Component</th>
                    <th>Description</th>
                    <th>Quantity</th>
                    <th>Unit Price</th>
                    <th>Total</th>
                </tr>
            </thead>
            <tbody>
                ${quote.components.map((qc: any) => `
                <tr>
                    <td>${qc.component.name}</td>
                    <td>${qc.component.description || 'N/A'}</td>
                    <td>${qc.quantity}</td>
                    <td>${formatCurrency(qc.priceAtTime)}</td>
                    <td>${formatCurrency(qc.priceAtTime * qc.quantity)}</td>
                </tr>
                `).join('')}
                <tr>
                    <td colspan="4"><strong>Labor Cost</strong></td>
                    <td>${formatCurrency(quote.laborCost)}</td>
                </tr>
            </tbody>
        </table>

        <div class="total-section">
            <div class="total-row">
                <span>Subtotal:</span>
                <span>${formatCurrency(subtotal)}</span>
            </div>
            <div class="total-row">
                <span>Contingency (${quote.contingencyRate}%):</span>
                <span>${formatCurrency(contingency)}</span>
            </div>
            <div class="total-row">
                <span>Profit Margin (${quote.profitMargin}%):</span>
                <span>${formatCurrency(profit)}</span>
            </div>
            ${maintenanceCost > 0 ? `
            <div class="total-row">
                <span>Maintenance Contract (${quote.maintenanceContract}):</span>
                <span>${formatCurrency(maintenanceCost)}</span>
            </div>
            ` : ''}
            ${warrantyCost > 0 ? `
            <div class="total-row">
                <span>Warranty Extension (${quote.warrantyExtension}):</span>
                <span>${formatCurrency(warrantyCost)}</span>
            </div>
            ` : ''}
            <div class="total-row grand-total">
                <span>TOTAL AMOUNT:</span>
                <span>${formatCurrency(total)}</span>
            </div>
        </div>
    </div>

    <div class="terms">
        <strong>Terms and Conditions:</strong><br>
        • This quotation is valid for 30 days from the date of issue.<br>
        • 50% advance payment required upon order confirmation.<br>
        • Delivery timeline: 8-12 weeks from order confirmation.<br>
        • Warranty: 2 years standard warranty on all components.<br>
        • Installation charges are included in the labor cost.<br>
        • Prices are exclusive of applicable taxes.
    </div>

    <div class="footer">
        <p>ElevateIQ - AI-Powered Elevator Quotation System</p>
        <p>This quotation was generated using intelligent costing algorithms and AI assistance.</p>
        <p>For questions, contact your sales representative: ${quote.user.email}</p>
    </div>
</body>
</html>
  `
}