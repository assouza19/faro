import { ConversationEngine } from "./application/conversation.engine";
import { ChatRequestDto } from "./dto/chat-request.dto";
export declare class ChatController {
    private readonly conversationEngine;
    constructor(conversationEngine: ConversationEngine);
    chat(request: ChatRequestDto): import("./dto/chat-response.dto").ChatResponseDto;
}
