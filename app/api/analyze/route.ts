import { NextRequest, NextResponse } from 'next/server';
import { AnalyzeRequest, AnalyzeResponse } from '@/lib/types';
import { callLLMForAnalysis, mockLLMAnalysis } from '@/lib/llm';

// TODO: Set to false when you have configured your LLM API
const USE_MOCK = process.env.USE_MOCK_LLM === 'true' || !process.env.LLM_API_KEY;

export async function POST(request: NextRequest): Promise<NextResponse<AnalyzeResponse>> {
  try {
    const body: AnalyzeRequest = await request.json();

    // Validate input
    if (!body.text || typeof body.text !== 'string') {
      return NextResponse.json(
        {
          success: false,
          error: 'Text is required',
        },
        { status: 400 }
      );
    }

    const text = body.text.trim();

    // Validate text length
    if (text.length < 100) {
      return NextResponse.json(
        {
          success: false,
          error: 'Text must be at least 100 characters long',
        },
        { status: 400 }
      );
    }

    if (text.length > 5000) {
      return NextResponse.json(
        {
          success: false,
          error: 'Text must be less than 5,000 characters. Consider splitting your document.',
        },
        { status: 400 }
      );
    }

    // Validate brutality level
    const brutalityLevel = Math.min(10, Math.max(0, body.brutalityLevel || 5));

    // TODO: Add usage/session validation here
    // const session = await getOrCreateSession();
    // const canAnalyze = await canPerformAnalysis(session.id);
    // if (!canAnalyze.allowed) {
    //   return NextResponse.json(
    //     {
    //       success: false,
    //       error: canAnalyze.reason || 'Analysis not allowed',
    //     },
    //     { status: 403 }
    //   );
    // }

    // Call LLM for analysis
    let analysis;
    if (USE_MOCK) {
      console.log('Using mock LLM analysis (set LLM_API_KEY to use real LLM)');
      analysis = await mockLLMAnalysis(text, brutalityLevel);
    } else {
      analysis = await callLLMForAnalysis(text, brutalityLevel);
    }

    // TODO: Save analysis to database
    // await saveAnalysis(analysis);

    // TODO: Mark free analysis as used
    // await markFreeAnalysisUsed(session.id);

    return NextResponse.json({
      success: true,
      data: analysis,
    });
  } catch (error) {
    console.error('Analysis error:', error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred',
      },
      { status: 500 }
    );
  }
}
