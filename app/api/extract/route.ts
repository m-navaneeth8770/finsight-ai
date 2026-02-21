import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    // Check file type
    if (file.type !== "application/pdf" && file.type !== "text/plain") {
      return NextResponse.json(
        { error: "Invalid file type. Only PDF and TXT files are supported" },
        { status: 400 }
      );
    }

    let extractedText = "";

    // Handle text files
    if (file.type === "text/plain") {
      extractedText = await file.text();
    }
    // Handle PDF files - return base64 for client-side processing
    else if (file.type === "application/pdf") {
      const bytes = await file.arrayBuffer();
      const base64 = Buffer.from(bytes).toString('base64');
      
      return NextResponse.json({
        success: true,
        isPdf: true,
        pdfData: base64,
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,
      });
    }

    return NextResponse.json({
      success: true,
      text: extractedText,
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type,
    });
  } catch (error) {
    console.error("Error extracting text:", error);
    return NextResponse.json(
      { error: "Failed to extract text from document" },
      { status: 500 }
    );
  }
}
