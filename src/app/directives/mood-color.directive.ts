import { Directive, Input, HostBinding, OnChanges } from '@angular/core';

@Directive({
  selector: '[moodColor]'
})
export class MoodColorDirective implements OnChanges {

  @Input() moodColor: string = '';

  // Bind style.background-color directly to the host element
  @HostBinding('style.backgroundColor') bgColor: string = '';

  // Bind text color for better visibility
  @HostBinding('style.color') textColor = 'black';

  ngOnChanges(): void {
    this.bgColor = this.getColor(this.moodColor);
  }

  private getColor(mood: string): string {
    switch (mood) {
      case 'happy': return '#fce588';    
      case 'sad': return '#a4c6f2';       
      case 'angry': return '#f7a8a8';     
      case 'calm': return '#b7f8d3';     
      case 'love': return '#fbc0d9';      
      default: return 'white';
    }
  }
}
