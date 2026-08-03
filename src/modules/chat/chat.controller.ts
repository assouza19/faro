import { Body, Controller, Post } from "@nestjs/common";
import { ConversationEngine } from "./application/conversation.engine";
import { ChatRequestDto } from "./dto/chat-request.dto";
import { Conversation } from "./domain/conversation";

@Controller("chat")
export class ChatController {
  constructor(private readonly conversationEngine: ConversationEngine) {}
  @Post()
  chat(@Body() request: ChatRequestDto) {
    const conversation = new Conversation(request.userId, request.message);
    return this.conversationEngine.ask(conversation);
  }
}
