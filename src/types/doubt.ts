export type ImageSolveResponse = {
  success: boolean;
  message: string;
  data: {
    extractedText: string;
    solution: string;
    ocrProvider: string;
    ocrConfidence: number;
    aiProvider: string;
    model: string;
  };
};

