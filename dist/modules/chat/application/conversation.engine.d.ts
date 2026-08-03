import { ChatResponseDto } from "../dto/chat-response.dto";
import { Conversation } from "../domain/conversation";
export declare class ConversationEngine {
    ask(conversation: Conversation): ChatResponseDto;
}
