import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Pokemon } from '../donnees-pokemons/pokemon';
import { FormPokemonComponent } from '../edit-pokemon/form-pokemon.component';

@Component({
  selector: 'app-add-pokemon',
  standalone: true,
  imports: [CommonModule, FormPokemonComponent],
  template: `
    <div class="container">
      <app-form-pokemon [pokemon]="pokemon" [isAddMode]="true"></app-form-pokemon>
    </div>
  `,
  styles: [`
    .container {
      padding: 20px;
    }
  `]
})
export class AddPokemonComponent implements OnInit {
  pokemon!: Pokemon;

  ngOnInit() {
    // Task 6: Initialize new pokemon with default values
    this.pokemon = new Pokemon();
    // Task 7: Set default rarity to 1
    this.pokemon.rarity = 1;
  }
}