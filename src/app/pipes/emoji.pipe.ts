import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'emoji'
})
export class EmojiPipe implements PipeTransform {

  transform(mood: string): string {
    const emojis: any = {
      happy: '😊',
      sad: '😢',
      angry: '😡',
      love: '❤️',
      calm: '😌',
      excited: '🤩',
      fear: '😨',
    };

    return emojis[mood] || '🙂'; 
  }
}
