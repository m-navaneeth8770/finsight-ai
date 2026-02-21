import { NextRequest, NextResponse } from "next/server";

interface AnalysisResult {
  total_income: number | string;
  total_expenses: number | string;
  major_categories: Array<{ name: string; amount: number | string }>;
  anomalies: string[];
  summary: string;
  risk_flags: string[];
  risk_score: number;
  risk_level: "Low" | "Medium" | "High";
  risk_reasons: string[];
  compliance_flags: Array<{
    issue: string;
    severity: "Low" | "Medium" | "High";
  }>;
  document_summaries: Array<{
    file_name: string;
    summary: string;
  }>;
  decision: {
    recommendation: "Approve" | "Review" | "Reject";
    confidence: number;
    justification: string;
  };
}

function safeJsonParse(text: string) {
  try {
    return JSON.parse(text);
  } catch (e) {
    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
    return JSON.parse(cleaned);
  }
}

export async function POST(request: NextRequest) {
  console.log("=== Analyze API Route Called ===");
  
  try {
    const { documents } = await request.json();
    console.log("Received documents:", documents?.length || 0);

    if (!documents || !Array.isArray(documents) || documents.length === 0) {
      console.error("No documents provided in request");
      return NextResponse.json(
        { error: "No documents provided" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === "your_gemini_api_key_here") {
      console.error("Gemini API key not configured");
      return NextResponse.json(
        { error: "Gemini API key not configured. Please add your API key to the .env file" },
        { status: 500 }
      );
    }

    console.log("API key found, preparing request to Gemini");

    // Build document list for system instruction
    const documentList = documents.map((doc: any, index: number) => 
      `${index + 1}. ${doc.fileName}`
    ).join("\n");

    const systemInstruction = `You are an enterprise-grade financial underwriting AI agent.

Analyze the attached financial document and extract structured financial intelligence.

Strict Requirements:
- Return ONLY valid JSON
- Do not include markdown
- Do not include explanations
- Do not wrap response in code blocks
- Ensure all numeric values are numbers (not strings)
- If a value is not found, return null

Return JSON with this exact structure:
{
  "total_income": number | null,
  "total_expenses": number | null,
  "major_categories": [
    {
      "name": string,
      "amount": number
    }
  ],
  "anomalies": string[],
  "summary": string,
  "risk_flags": string[],
  "risk_score": number,
  "risk_level": "Low" | "Medium" | "High",
  "risk_reasons": string[],
  "compliance_flags": [
    {
      "issue": string,
      "severity": "Low" | "Medium" | "High"
    }
  ],
  "document_summaries": [
    {
      "file_name": string,
      "summary": string
    }
  ],
  "decision": {
    "recommendation": "Approve" | "Review" | "Reject",
    "confidence": number,
    "justification": string
  }
}

Analysis Guidelines:
- Extract total_income and total_expenses as numbers
- Identify major spending/income categories with amounts
- Detect anomalies: unusual patterns, spikes, inconsistencies
- Flag compliance risks: irregular transactions, cash flow issues, dependency risks
- Calculate risk_score (0-100): 0=lowest risk, 100=highest risk
- Set risk_level: "Low" (0-33), "Medium" (34-66), "High" (67-100)
- Provide specific risk_reasons
- Make underwriting decision: "Approve", "Review", or "Reject"
- Set confidence (0-100) for decision certainty
- Provide clear justification for decision

Documents to analyze:
${documentList}

Return ONLY the JSON object. No additional text.`;

    // Prepare contents with inline data for each document
    const contents = documents.map((doc: any) => ({
      role: "user",
      parts: [
        {
          inlineData: {
            mimeType: doc.mimeType,
            data: doc.base64Data,
          },
        },
      ],
    }));

    // Use Gemini API with multimodal support
    console.log("Sending request to Gemini API...");
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: systemInstruction }],
          },
          contents,
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.1,
            topP: 0.8,
            maxOutputTokens: 4096,
          },
        }),
      }
    );

    console.log("Gemini API response status:", response.status);

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Gemini API Error:", errorData);
      throw new Error(errorData.error?.message || "Gemini API request failed");
    }

    const data = await response.json();
    console.log("Gemini API response received");
    
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!content) {
      console.error("No content in Gemini response");
      throw new Error("No response from Gemini");
    }

    console.log("Content received, length:", content.length);

    // Strict JSON validation
    let analysis: AnalysisResult;
    try {
      // Use safe JSON parser
      console.log("Parsing JSON response...");
      analysis = safeJsonParse(content);
      console.log("JSON parsed successfully");

      // Validate required fields
      if (!analysis || typeof analysis !== 'object') {
        throw new Error("Invalid analysis structure");
      }

    } catch (parseError) {
      console.error("JSON Parse Error:", parseError);
      console.error("Raw content:", content.substring(0, 500));
      
      // Return fallback structure
      return NextResponse.json({
        success: true,
        analysis: {
          total_income: "N/A",
          total_expenses: "N/A",
          major_categories: [],
          anomalies: ["Unable to parse AI response"],
          summary: "The AI was unable to analyze this document properly. Please try uploading a clearer document or try again.",
          risk_flags: ["Analysis failed - please retry"],
          risk_score: 50,
          risk_level: "Medium",
          risk_reasons: ["Unable to complete risk assessment"],
          compliance_flags: [],
          document_summaries: documents.map((doc: any) => ({
            file_name: doc.fileName,
            summary: "Analysis failed for this document",
          })),
          decision: {
            recommendation: "Review",
            confidence: 0,
            justification: "Unable to make a decision due to analysis failure",
          },
        },
      });
    }

    // Ensure all required fields exist with defaults and proper types
    const validatedAnalysis: AnalysisResult = {
      total_income: typeof analysis.total_income === 'number' ? analysis.total_income : (analysis.total_income === null ? "N/A" : "N/A"),
      total_expenses: typeof analysis.total_expenses === 'number' ? analysis.total_expenses : (analysis.total_expenses === null ? "N/A" : "N/A"),
      major_categories: Array.isArray(analysis.major_categories) ? analysis.major_categories : [],
      anomalies: Array.isArray(analysis.anomalies) ? analysis.anomalies : [],
      summary: analysis.summary || "No summary available",
      risk_flags: Array.isArray(analysis.risk_flags) ? analysis.risk_flags : [],
      risk_score: typeof analysis.risk_score === 'number' ? Math.min(100, Math.max(0, analysis.risk_score)) : 50,
      risk_level: analysis.risk_level || "Medium",
      risk_reasons: Array.isArray(analysis.risk_reasons) ? analysis.risk_reasons : [],
      compliance_flags: Array.isArray(analysis.compliance_flags) ? analysis.compliance_flags : [],
      document_summaries: Array.isArray(analysis.document_summaries) ? analysis.document_summaries : documents.map((doc: any) => ({
        file_name: doc.fileName,
        summary: "Summary not provided",
      })),
      decision: {
        recommendation: analysis.decision?.recommendation || "Review",
        confidence: typeof analysis.decision?.confidence === 'number' ? Math.min(100, Math.max(0, analysis.decision.confidence)) : 50,
        justification: analysis.decision?.justification || "Unable to make a decision with available data",
      },
    };

    console.log("Analysis validated successfully");
    console.log("Returning response with analysis data");

    return NextResponse.json({
      success: true,
      analysis: validatedAnalysis,
    });
  } catch (error) {
    console.error("=== Error in Analyze API Route ===");
    console.error("Error analyzing document:", error);
    
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Failed to analyze document",
      },
      { status: 500 }
    );
  }
}
