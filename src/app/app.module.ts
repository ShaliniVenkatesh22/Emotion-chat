import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { ChatComponent } from './chat/chat.component';
import { EmojiPipe } from './pipes/emoji.pipe';
import { MockPipe } from './pipes/mock.pipe';
import { MoodColorDirective } from './directives/mood-color.directive';
import { APP_THEME, AppTheme } from './tokens/theme.token';
import { FormsModule } from '@angular/forms';
import { ChatService } from './services/chat.service';

const theme: AppTheme = {
  happy: '#fff59d',
  sad: '#90caf9',
  angry: '#ef9a9a',
  calm: '#c8e6c9',
  love: '#f8bbd0'
};

@NgModule({
  declarations: [AppComponent, ChatComponent, EmojiPipe, MockPipe, MoodColorDirective],
  imports: [BrowserModule, FormsModule],
  providers: [ChatService, { provide: APP_THEME, useValue: theme }],
  bootstrap: [AppComponent]
})
export class AppModule { }
