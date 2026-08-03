import { Injectable } from "@nestjs/common";
import { ChatResponseDto } from "../dto/chat-response.dto";
import { Conversation } from "../domain/conversation";

@Injectable()
export class ConversationEngine {
  ask(conversation: Conversation): ChatResponseDto {
    return {
      message: "Olá! Eu sou o Faro 👋",
    };
  }
}
