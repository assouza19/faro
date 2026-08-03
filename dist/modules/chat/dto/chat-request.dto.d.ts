import { Conversation } from "../domain/conversation";
export declare class ChatRequestDto {
    userId: string;
    message: string;
    toConversation(): Conversation;
}
