import { Component, OnInit } from '@angular/core';
import { ChatService, ChatMessage } from '../services/chat.service';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent implements OnInit {

  messages: ChatMessage[] = [];

  inputText = '';
  selectedMood = 'happy';

  constructor(private chat: ChatService) {}

  ngOnInit() {
    this.messages = this.chat.getMessages();
  }

  send() {
    if (!this.inputText.trim()) return;

    this.chat.addMessage(this.inputText.trim(), this.selectedMood);

    this.messages = this.chat.getMessages();

    this.inputText = '';
  }

  clear() {
    this.chat.clear();

    this.messages = this.chat.getMessages();
  }
}
