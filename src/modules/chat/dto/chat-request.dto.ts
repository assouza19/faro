// chat-request.dto.ts

import { IsNotEmpty, IsString } from "class-validator";
import { Conversation } from "../domain/conversation";

export class ChatRequestDto {
  @IsString()
  @IsNotEmpty()
  userId: string;

  @IsString()
  @IsNotEmpty()
  message: string;

  toConversation(): Conversation {
    return new Conversation(this.userId, this.message);
  }
}
