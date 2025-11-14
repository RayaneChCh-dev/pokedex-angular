import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Pokemon } from '../donnees-pokemons/pokemon';
import { PokemonsService } from '../pokemons.service';
import { PokemonTypeColorPipe } from '../pipes/pokemon-type-color.pipe';
import { RarityStarsPipe } from '../pipes/rarity-stars.pipe';

@Component({
  selector: 'app-form-pokemon',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    PokemonTypeColorPipe,
    RarityStarsPipe
  ],
  templateUrl: './form-pokemon.component.html',
  styleUrls: ['./form-pokemon.component.css']
})
export class FormPokemonComponent implements OnInit {
  @Input() pokemon!: Pokemon;
  @Input() isAddMode: boolean = false;
  
  types: string[] = [];

  constructor(
    private pokemonsService: PokemonsService,
    private router: Router
  ) {}

  ngOnInit() {
    this.types = this.pokemonsService.getPokemonTypes();
    
    // Task 7: Ensure rarity has a default value for new pokemons
    if (this.isAddMode && !this.pokemon.rarity) {
      this.pokemon.rarity = 1;
    }
  }

  hasType(type: string): boolean {
    return this.pokemon.types.includes(type);
  }

  onTypeChange(type: string, event: any) {
    if (event.target.checked) {
      // Task 8: Validate max 3 types
      if (this.pokemon.types.length < 3) {
        this.pokemon.types.push(type);
      } else {
        event.target.checked = false;
      }
    } else {
      const index = this.pokemon.types.indexOf(type);
      if (index > -1) {
        this.pokemon.types.splice(index, 1);
      }
    }
  }

  // Task 8: Form validation on submit
  onSubmit() {
    // Validate all fields
    if (!this.validatePokemon()) {
      return;
    }

    if (this.isAddMode) {
      // Task 6 & 7: Add new pokemon with rarity
      this.pokemonsService.addPokemon(this.pokemon).subscribe(() => {
        this.router.navigate(['/pokemon/all']);
      });
    } else {
      // Task 1 & 5: Update pokemon (including picture and rarity)
      this.pokemonsService.updatePokemon(this.pokemon).subscribe(() => {
        this.router.navigate(['/pokemon', this.pokemon.id]);
      });
    }
  }

  // Task 8: Validation method
  private validatePokemon(): boolean {
    // Validate name
    if (!this.pokemon.name || this.pokemon.name.length < 3 || this.pokemon.name.length > 25) {
      alert('Le nom doit contenir entre 3 et 25 caractères.');
      return false;
    }

    // Validate HP
    if (!this.pokemon.hp || this.pokemon.hp < 1 || this.pokemon.hp > 999) {
      alert('Les points de vie doivent être entre 1 et 999.');
      return false;
    }

    // Validate CP
    if (!this.pokemon.cp || this.pokemon.cp < 1 || this.pokemon.cp > 99) {
      alert('Les points de dégâts doivent être entre 1 et 99.');
      return false;
    }

    // Validate picture URL
    if (!this.pokemon.picture || !this.pokemon.picture.match(/^https?:\/\/.+/)) {
      alert('L\'URL de l\'image doit être valide et commencer par http:// ou https://');
      return false;
    }

    // Validate rarity
    if (!this.pokemon.rarity || this.pokemon.rarity < 1 || this.pokemon.rarity > 5) {
      alert('La rareté doit être entre 1 et 5.');
      return false;
    }

    // Validate types
    if (this.pokemon.types.length === 0) {
      alert('Veuillez sélectionner au moins un type.');
      return false;
    }

    if (this.pokemon.types.length > 3) {
      alert('Vous ne pouvez pas sélectionner plus de 3 types.');
      return false;
    }

    return true;
  }

  onCancel() {
    if (this.isAddMode) {
      this.router.navigate(['/pokemon/all']);
    } else {
      this.router.navigate(['/pokemon', this.pokemon.id]);
    }
  }
}