import { Inject, Injectable } from '@angular/core';
import { APP_THEME, AppTheme } from '../tokens/theme.token';

export interface ChatMessage {
  id: string;
  text: string;
  mood: string;
  time: Date;
}

@Injectable({
  providedIn: 'root'
})
export class ChatService {

  private messages: ChatMessage[] = [];

  constructor(@Inject(APP_THEME) public theme: AppTheme) {
    this.messages.push({
      id: 'm0',
      text: 'Welcome to Emotion-Changer Chat!',
      mood: 'calm',
      time: new Date()
    });
  }

  getMessages(): ChatMessage[] {
    return this.messages;
  }

  addMessage(text: string, mood: string) {
    this.messages.push({
      id: 'm' + Date.now(),
      text,
      mood,
      time: new Date()
    });
  }

  clear() {
    this.messages = [];
  }
}