export type TutorRole = "user" | "assistant";

export type TutorHistoryMessage = {
  role: TutorRole;
  content: string;
};

export type TutorChatMessage = TutorHistoryMessage & {
  id: string;
  isError?: boolean;
};

export type TutorReply = {
  success: boolean;
  message: string;
  data: {
    reply: string;
    provider: string;
    model: string;
    responseStyle: string;
    agent?: {
      mode: string;
      selectedTool: string;
      availableTools: string[];
    };
  };
};
