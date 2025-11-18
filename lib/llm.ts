import { v4 as uuidv4 } from 'uuid';
import { DocumentAnalysis, ParagraphAnalysis } from './types';
import { SYSTEM_PROMPT, getUserPrompt, splitIntoParagraphs } from './prompts';

// TODO: Configure these environment variables with your LLM provider
// Supported providers: OpenRouter, OpenAI, Anthropic (adjust the API format accordingly)
const LLM_API_URL = process.env.LLM_API_URL || 'https://openrouter.ai/api/v1/chat/completions';
const LLM_API_KEY = process.env.LLM_API_KEY || '';

// TODO: Set your preferred model
// Examples:
// - OpenRouter: 'anthropic/claude-3-sonnet', 'openai/gpt-4-turbo'
// - OpenAI: 'gpt-4-turbo-preview'
// - Anthropic: 'claude-3-sonnet-20240229'
const LLM_MODEL = process.env.LLM_MODEL || 'anthropic/claude-3-sonnet';

interface LLMResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}

interface ParsedLLMResponse {
  paragraphs: Array<{
    index: number;
    text: string;
    overallSeverity: 'green' | 'yellow' | 'red';
    issues: Array<{
      category: 'clarity' | 'strategy' | 'reality';
      severity: 'green' | 'yellow' | 'red';
      title: string;
      description: string;
      suggestion: string;
    }>;
  }>;
}

export async function callLLMForAnalysis(
  text: string,
  brutalityLevel: number,
  userId?: string
): Promise<DocumentAnalysis> {
  // Split text into paragraphs
  const paragraphs = splitIntoParagraphs(text);

  if (paragraphs.length === 0) {
    throw new Error('No valid paragraphs found in the text');
  }

  // Build the prompt
  const userPrompt = getUserPrompt(text, brutalityLevel, paragraphs);

  // TODO: Adjust request format based on your LLM provider
  // This format works for OpenAI-compatible APIs (OpenRouter, OpenAI, etc.)
  const requestBody = {
    model: LLM_MODEL,
    messages: [
      {
        role: 'system',
        content: SYSTEM_PROMPT,
      },
      {
        role: 'user',
        content: userPrompt,
      },
    ],
    temperature: 0.7,
    max_tokens: 4000,
    // For OpenRouter, you might want to add:
    // headers: { 'HTTP-Referer': 'https://your-site.com' }
  };

  // Make the API call
  const response = await fetch(LLM_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${LLM_API_KEY}`,
      // TODO: Add any provider-specific headers
      // 'HTTP-Referer': 'https://your-site.com', // For OpenRouter
      // 'X-Title': 'Ghostwriter with Teeth', // For OpenRouter
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('LLM API error:', errorText);
    throw new Error(`LLM API request failed: ${response.status} ${response.statusText}`);
  }

  const llmResponse: LLMResponse = await response.json();

  // Extract the content from the response
  const content = llmResponse.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error('No content in LLM response');
  }

  // Parse the JSON response
  let parsedResponse: ParsedLLMResponse;
  try {
    // Try to extract JSON from the response (in case there's extra text)
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON found in response');
    }
    parsedResponse = JSON.parse(jsonMatch[0]);
  } catch (parseError) {
    console.error('Failed to parse LLM response:', content);
    throw new Error('Failed to parse LLM response as JSON');
  }

  // Validate and transform the response
  const paragraphAnalyses: ParagraphAnalysis[] = parsedResponse.paragraphs.map((p, index) => ({
    index: p.index ?? index,
    text: p.text || paragraphs[index] || '',
    overallSeverity: validateSeverity(p.overallSeverity),
    issues: (p.issues || []).map(issue => ({
      category: validateCategory(issue.category),
      severity: validateSeverity(issue.severity),
      title: issue.title || 'Issue found',
      description: issue.description || 'No description provided',
      suggestion: issue.suggestion || 'No suggestion provided',
    })),
  }));

  // Build the final DocumentAnalysis
  const analysis: DocumentAnalysis = {
    id: uuidv4(),
    userId,
    createdAt: new Date().toISOString(),
    brutalityLevel,
    originalText: text,
    paragraphs: paragraphAnalyses,
  };

  return analysis;
}

// Validation helpers
function validateSeverity(severity: string): 'green' | 'yellow' | 'red' {
  if (severity === 'green' || severity === 'yellow' || severity === 'red') {
    return severity;
  }
  return 'yellow'; // Default to yellow if invalid
}

function validateCategory(category: string): 'clarity' | 'strategy' | 'reality' {
  if (category === 'clarity' || category === 'strategy' || category === 'reality') {
    return category;
  }
  return 'clarity'; // Default to clarity if invalid
}

// Mock function for development/testing without LLM
export async function mockLLMAnalysis(
  text: string,
  brutalityLevel: number,
  userId?: string
): Promise<DocumentAnalysis> {
  const paragraphs = splitIntoParagraphs(text);

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  const paragraphAnalyses: ParagraphAnalysis[] = paragraphs.map((para, index) => {
    // Generate mock issues based on brutality level
    const numIssues = Math.min(3, Math.ceil(brutalityLevel / 3));
    const severities: Array<'green' | 'yellow' | 'red'> = ['green', 'yellow', 'red'];

    // Higher brutality = more likely to be harsh
    const severityIndex = Math.min(
      2,
      Math.floor(Math.random() * (1 + brutalityLevel / 4))
    );

    const issues = Array.from({ length: numIssues }, (_, i) => ({
      category: (['clarity', 'strategy', 'reality'] as const)[i % 3],
      severity: severities[Math.min(severityIndex, 2)],
      title: getMockIssueTitle(i, brutalityLevel),
      description: getMockIssueDescription(i, brutalityLevel),
      suggestion: getMockIssueSuggestion(i),
    }));

    return {
      index,
      text: para,
      overallSeverity: severities[severityIndex],
      issues,
    };
  });

  return {
    id: uuidv4(),
    userId,
    createdAt: new Date().toISOString(),
    brutalityLevel,
    originalText: text,
    paragraphs: paragraphAnalyses,
  };
}

// Mock content generators
function getMockIssueTitle(index: number, brutality: number): string {
  const titles = [
    brutality >= 7 ? 'This is pure corporate fluff' : 'Could be more specific',
    brutality >= 7 ? 'Where\'s the proof?' : 'Claims need supporting evidence',
    brutality >= 7 ? 'Reader doesn\'t care about this' : 'Missing reader benefit',
  ];
  return titles[index % titles.length];
}

function getMockIssueDescription(index: number, brutality: number): string {
  const descriptions = [
    brutality >= 7
      ? 'This paragraph is drowning in jargon. A 5th grader should be able to understand your value proposition.'
      : 'Consider simplifying the language to improve readability.',
    brutality >= 7
      ? 'You claim to be "industry-leading" but provide zero evidence. VCs hear this 50 times a day.'
      : 'Adding specific metrics or case studies would strengthen this claim.',
    brutality >= 7
      ? 'This reads like a feature list. Your reader is thinking "so what?" the entire time.'
      : 'Try connecting features to specific benefits for your target audience.',
  ];
  return descriptions[index % descriptions.length];
}

function getMockIssueSuggestion(index: number): string {
  const suggestions = [
    'Replace jargon with plain English. Use the "grandma test" - would your grandma understand this?',
    'Add a specific number, case study, or third-party validation to support this claim.',
    'Rewrite to lead with the benefit. Format: "[Benefit] because [Feature]"',
  ];
  return suggestions[index % suggestions.length];
}
