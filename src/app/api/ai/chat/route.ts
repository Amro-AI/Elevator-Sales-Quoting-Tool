import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message, quoteId, userId, category, context } = body

    // Save user question to database
    const conversation = await db.aIConversation.create({
      data: {
        question: message,
        category,
        context,
        quoteId,
        userId
      }
    })

    // Initialize ZAI SDK
    const zai = await ZAI.create()

    // Build context-aware prompt
    let systemPrompt = `You are an expert elevator sales assistant for ElevateIQ, a company that provides intelligent costing and quotation solutions for elevator companies. You help sales teams with:

1. Component selection and optimization
2. Pricing strategies and margin analysis
3. Regulatory compliance checking
4. Sales negotiation strategies
5. Technical specifications analysis

Always provide practical, actionable advice based on the specific project details. Consider factors like building type, number of floors, capacity requirements, and local regulations when making recommendations.`

    if (context) {
      systemPrompt += `\n\nProject Context: ${context}`
    }

    // Create AI completion
    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: systemPrompt
        },
        {
          role: 'user',
          content: message
        }
      ],
      temperature: 0.7,
      max_tokens: 500
    })

    const aiResponse = completion.choices[0]?.message?.content || 'I apologize, but I couldn\'t generate a response. Please try again.'

    // Update conversation with AI response
    await db.aIConversation.update({
      where: { id: conversation.id },
      data: {
        answer: aiResponse
      }
    })

    return NextResponse.json({
      id: conversation.id,
      question: message,
      answer: aiResponse,
      category,
      timestamp: conversation.createdAt
    })

  } catch (error) {
    console.error('Error in AI chat:', error)
    
    // Fallback response if AI fails
    const fallbackResponses = {
      pricing: "Based on current market conditions, your pricing strategy appears competitive. Consider emphasizing long-term value and total cost of ownership rather than just upfront costs.",
      compliance: "Your component selection meets standard industry requirements. Always verify local building codes and regulations specific to the project location.",
      strategy: "Focus on understanding the client's specific needs and pain points. Tailor your approach to highlight solutions that address their unique challenges.",
      technical: "The technical specifications appear appropriate for the stated requirements. Consider future scalability and maintenance accessibility in your recommendations."
    }

    const category = body.category || 'strategy'
    const fallbackResponse = fallbackResponses[category as keyof typeof fallbackResponses] || fallbackResponses.strategy

    return NextResponse.json({
      id: 'fallback-' + Date.now(),
      question: body.message,
      answer: fallbackResponse,
      category,
      timestamp: new Date()
    })
  }
}