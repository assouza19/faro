import { Module } from "@nestjs/common";
import { ChatController } from "./chat.controller";
import { ConversationEngine } from "./application/conversation.engine";

@Module({
  controllers: [ChatController],
  providers: [ConversationEngine],
})
export class ChatModule {}
