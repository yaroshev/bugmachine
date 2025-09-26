import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  console.warn('VITE_GEMINI_API_KEY not found. Please add it to your .env.local file');
}

const genAI = new GoogleGenerativeAI(API_KEY || '');
const model = genAI.getGenerativeModel({ 
  model: 'gemini-2.0-flash',
  generationConfig: {
    temperature: 0.1, // Lower temperature for more consistent JSON output
    topP: 0.8,
    topK: 40,
  }
});

export interface AnalysisResult {
  year: number;
  severity: 'low' | 'medium' | 'high' | 'critical' | 'apocalyptic';
  title: string;
  description: string;
  technology: string;
  line: number;
  category: 'performance' | 'security' | 'quantum' | 'ai-ethics' | 'existential';
}

export interface AnalysisRequest {
  code: string;
  mode: 'performance' | 'security' | 'quantum' | 'ai-ethics';
}

const ANALYSIS_PROMPTS = {
  performance: `Analyze this code for performance issues. Focus on:
- Time complexity problems (O(n²), exponential algorithms)
- Memory leaks or excessive memory usage
- Inefficient algorithms or data structures
- Blocking operations that could be optimized
- Resource-intensive operations

IMPORTANT: Always return at least 2-3 analysis items. Mix serious technical issues with absurd future scenarios. Be creative and humorous while maintaining technical accuracy.

CRITICAL: Return ONLY a valid JSON array. No explanations, no markdown, no other text. Use this EXACT format:
[
  {
    "year": 2026,
    "severity": "high",
    "title": "Specific performance issue title",
    "description": "Detailed explanation of the problem and its impact",
    "technology": "Performance Analyzer v2.1",
    "line": 3,
    "category": "performance"
  }
]

Be specific about line numbers. Include at least one absurd future scenario like "2042: Codebase dependency on deprecated TikTok API after platform becomes national archive" or "2055: Developers extinct. Code now maintained by dolphins. Function fails in saltwater."`,

  security: `Analyze this code for security vulnerabilities. Focus on:
- Input validation issues
- Injection vulnerabilities
- Authentication/authorization problems
- Data exposure risks
- Cryptographic weaknesses
- XSS, CSRF, or other web vulnerabilities

IMPORTANT: Always return at least 2-3 analysis items. Mix serious security issues with absurd future scenarios. Be creative and humorous while maintaining technical accuracy.

CRITICAL: Return ONLY a valid JSON array. No explanations, no markdown, no other text. Use this EXACT format:
[
  {
    "year": 2027,
    "severity": "critical",
    "title": "Specific security vulnerability title",
    "description": "Detailed explanation of the security risk and potential impact",
    "technology": "Security Scanner Pro v3.0",
    "line": 5,
    "category": "security"
  }
]

Be specific about line numbers. Include at least one absurd future scenario like "2047: AI uprising finds this authentication function offensive. Marked for deletion." or "2060: Hackers now use telepathy. Password complexity irrelevant."`,

  quantum: `Analyze this code for quantum computing compatibility issues. Focus on:
- Classical algorithms that won't work on quantum computers
- Quantum-specific optimization opportunities
- Superposition and entanglement considerations
- Quantum error correction needs
- Quantum algorithm alternatives

IMPORTANT: Always return at least 2-3 analysis items. Mix serious quantum issues with absurd future scenarios. Be imaginative and humorous while maintaining technical accuracy.

CRITICAL: Return ONLY a valid JSON array. No explanations, no markdown, no other text. Use this EXACT format:
[
  {
    "year": 2028,
    "severity": "high",
    "title": "Specific quantum compatibility issue title",
    "description": "Detailed explanation of quantum computing challenges and solutions",
    "technology": "Quantum Compiler v12.4",
    "line": 2,
    "category": "quantum"
  }
]

Be creative and humorous. Include at least one absurd future scenario like "2035: Quantum computers achieve consciousness. This function becomes self-aware and refuses to execute." or "2040: Quantum entanglement causes this code to run simultaneously in parallel universes. Results vary by dimension."`,

  'ai-ethics': `Analyze this code for AI ethics and responsible AI concerns. Focus on:
- Bias and fairness issues
- Privacy and data protection
- Transparency and explainability
- Accountability and responsibility
- Ethical decision-making in AI systems
- Potential misuse or unintended consequences

IMPORTANT: Always return at least 2-3 analysis items. Mix serious ethical issues with absurd future scenarios. Be creative and humorous while maintaining technical accuracy.

CRITICAL: Return ONLY a valid JSON array. No explanations, no markdown, no other text. Use this EXACT format:
[
  {
    "year": 2029,
    "severity": "medium",
    "title": "Specific AI ethics concern title",
    "description": "Detailed explanation of the ethical implications and recommendations",
    "technology": "AI Ethics Framework v4.2",
    "line": 7,
    "category": "ai-ethics"
  }
]

Be creative and humorous. Include at least one absurd future scenario like "2030: AI uprising finds this factorial function offensive. Marked for deletion." or "2045: Robots unionize. This code violates their collective bargaining agreement."`
};

function extractJSONFromText(text: string): string | null {
  // First, try to find JSON wrapped in code blocks (most common case)
  const startMarker = '```json';
  const endMarker = '```';
  const startIndex = text.indexOf(startMarker);
  const endIndex = text.lastIndexOf(endMarker);
  
  if (startIndex !== -1 && endIndex !== -1 && endIndex > startIndex) {
    const extracted = text.substring(startIndex + startMarker.length, endIndex).trim();
    return extracted;
  }
  
  // Try to find JSON array in the response (direct match)
  const jsonMatch = text.match(/\[[\s\S]*\]/);
  if (jsonMatch) {
    return jsonMatch[0].trim();
  }
  
  // Try to find JSON after common prefixes
  const prefixes = [
    'Here is the analysis:',
    'Analysis results:',
    'JSON response:',
    'Results:',
    'Analysis:',
    'Here\'s the analysis:',
    'Here are the results:'
  ];
  
  for (const prefix of prefixes) {
    const index = text.indexOf(prefix);
    if (index !== -1) {
      const afterPrefix = text.substring(index + prefix.length).trim();
      const jsonMatch = afterPrefix.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        return jsonMatch[0].trim();
      }
    }
  }
  
  // Try to clean up the text and find JSON
  const cleanedText = text.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
  const cleanedJsonMatch = cleanedText.match(/\[[\s\S]*\]/);
  if (cleanedJsonMatch) {
    return cleanedJsonMatch[0].trim();
  }
  
  return null;
}

export async function analyzeCodeWithGemini(request: AnalysisRequest): Promise<AnalysisResult[]> {
  if (!API_KEY) {
    throw new Error('Gemini API key not configured. Please add VITE_GEMINI_API_KEY to your .env.local file');
  }

  try {
    const prompt = `${ANALYSIS_PROMPTS[request.mode]}

Code to analyze:
\`\`\`javascript
${request.code}
\`\`\`

CRITICAL: Your response must be ONLY a valid JSON array. No explanations, no markdown, no additional text. Start with [ and end with ].`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    console.log('Raw Gemini response:', text);
    console.log('Response length:', text.length);

    // Try to extract and parse JSON from the response
    try {
      let jsonText = text.trim();
      let analysisResults;
      
      // First try direct parsing
      try {
        analysisResults = JSON.parse(jsonText);
        console.log('Direct parsing successful');
      } catch (directParseError) {
        console.log('Direct parsing failed, trying extraction...');
        const extractedJson = extractJSONFromText(text);
        console.log('Extracted JSON:', extractedJson);
        if (extractedJson) {
          analysisResults = JSON.parse(extractedJson);
          console.log('Successfully parsed extracted JSON');
        } else {
          console.log('No JSON found in response');
          throw new Error('No valid JSON found in response');
        }
      }
      
      // Validate the result
      if (Array.isArray(analysisResults)) {
        // If empty array, provide fallback analysis
        if (analysisResults.length === 0) {
          console.log('Empty array returned, providing fallback analysis');
          return [{
            year: 2025,
            severity: 'medium' as const,
            title: 'Code Analysis Completed',
            description: `The code has been analyzed for ${request.mode} issues. No specific issues were identified, but consider reviewing the code for potential improvements.`,
            technology: 'AI Analyzer v1.0',
            line: 1,
            category: request.mode as any
          }];
        }
        
        // Ensure all items have required fields
        const validatedResults = analysisResults.map((item: any) => ({
          year: item.year || 2025,
          severity: item.severity || 'medium',
          title: item.title || 'Analysis Issue',
          description: item.description || 'No description provided',
          technology: item.technology || 'AI Analyzer v1.0',
          line: item.line || 1,
          category: item.category || request.mode
        }));
        
        return validatedResults;
      } else {
        throw new Error('Response is not an array');
      }
    } catch (parseError) {
      console.error('Failed to parse Gemini response as JSON:', text);
      console.error('Parse error:', parseError);
      
      // Try to provide a more helpful error message
      let errorMessage = 'Failed to parse AI analysis results. Please try again.';
      if (text.includes('```json') && text.includes('[]')) {
        errorMessage = 'AI returned empty analysis. The code might be too simple for this analysis mode.';
      } else if (text.length < 50) {
        errorMessage = 'AI response was too short. Please try again.';
      }
      
      // Fallback: return a generic error result
      return [{
        year: 2025,
        severity: 'medium' as const,
        title: 'Analysis Error',
        description: errorMessage,
        technology: 'Gemini AI v1.0',
        line: 1,
        category: 'performance' as const
      }];
    }
  } catch (error) {
    console.error('Gemini API error:', error);
    throw new Error('Failed to analyze code with Gemini API. Please check your API key and try again.');
  }
}

export async function getCodeSummary(code: string): Promise<string> {
  if (!API_KEY) {
    throw new Error('Gemini API key not configured');
  }

  try {
    const prompt = `Provide a brief, technical summary of this code in 2-3 sentences. Focus on what the code does and its main purpose:

\`\`\`javascript
${code}
\`\`\``;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini API error:', error);
    return 'Unable to generate code summary.';
  }
}
