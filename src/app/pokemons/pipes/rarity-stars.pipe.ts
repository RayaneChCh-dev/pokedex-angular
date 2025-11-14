import { Pipe, PipeTransform } from '@angular/core';

// Task 4: Pipe for rarity field - displays stars based on rarity value
@Pipe({
  name: 'rarityStars',
  standalone: true
})
export class RarityStarsPipe implements PipeTransform {
  transform(rarity: number): string {
    if (!rarity || rarity < 1 || rarity > 5) {
      return '★'; // Default to 1 star if invalid
    }
    return '★'.repeat(rarity) + '☆'.repeat(5 - rarity);
  }
}