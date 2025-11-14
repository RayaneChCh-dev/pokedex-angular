import { Directive, ElementRef, Input, OnInit } from '@angular/core';

// Task 9: Directive that colors the card background based on rarity
@Directive({
  selector: '[pkmnRarityColor]',
  standalone: true
})
export class RarityColorDirective implements OnInit {
  @Input('pkmnRarityColor') rarity: number = 1;

  constructor(private el: ElementRef) {}

  ngOnInit() {
    this.setBackgroundColor();
  }

  private setBackgroundColor() {
    let color: string;

    switch (this.rarity) {
      case 1:
        color = '#f5f5f5'; // Common - light grey
        break;
      case 2:
        color = '#e3f2fd'; // Uncommon - light blue
        break;
      case 3:
        color = '#e8f5e9'; // Rare - light green
        break;
      case 4:
        color = '#fff3e0'; // Epic - light orange
        break;
      case 5:
        color = '#fce4ec'; // Legendary - light pink/red
        break;
      default:
        color = '#ffffff';
    }

    this.el.nativeElement.style.backgroundColor = color;
    this.el.nativeElement.style.transition = 'background-color 0.3s ease';
  }
}