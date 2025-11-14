import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Pokemon } from '../donnees-pokemons/pokemon';
import { PokemonsService } from '../pokemons.service';
import { PokemonTypeColorPipe } from '../pipes/pokemon-type-color.pipe';
import { RarityStarsPipe } from '../pipes/rarity-stars.pipe';

@Component({
  selector: 'app-pokemon-compare',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    PokemonTypeColorPipe,
    RarityStarsPipe
  ],
  templateUrl: './pokemon-compare.component.html',
  styleUrls: ['./pokemon-compare.component.css']
})
export class PokemonCompareComponent implements OnInit {
  allPokemons = signal<Pokemon[]>([]);
  pokemon1 = signal<Pokemon | null>(null);
  pokemon2 = signal<Pokemon | null>(null);
  selectedId1 = 0;
  selectedId2 = 0;

  constructor(
    private pokemonsService: PokemonsService,
    private router: Router
  ) {}

  ngOnInit() {
    this.pokemonsService.getPokemons().subscribe(pokemons => {
      this.allPokemons.set(pokemons);
    });
  }

  onPokemon1Change() {
    if (this.selectedId1 > 0) {
      this.pokemonsService.getPokemonById(this.selectedId1).subscribe(pokemon => {
        this.pokemon1.set(pokemon || null);
      });
    } else {
      this.pokemon1.set(null);
    }
  }

  onPokemon2Change() {
    if (this.selectedId2 > 0) {
      this.pokemonsService.getPokemonById(this.selectedId2).subscribe(pokemon => {
        this.pokemon2.set(pokemon || null);
      });
    } else {
      this.pokemon2.set(null);
    }
  }

  getWinner(stat: 'hp' | 'cp' | 'rarity'): 'left' | 'right' | 'tie' | null {
    if (!this.pokemon1() || !this.pokemon2()) return null;
    
    const value1 = this.pokemon1()![stat];
    const value2 = this.pokemon2()![stat];
    
    if (value1 > value2) return 'left';
    if (value2 > value1) return 'right';
    return 'tie';
  }

  getCommonTypes(): string[] {
    if (!this.pokemon1() || !this.pokemon2()) return [];
    return this.pokemon1()!.types.filter(type => 
      this.pokemon2()!.types.includes(type)
    );
  }

  getUniqueTypes(pokemon: Pokemon | null): string[] {
    if (!pokemon || !this.pokemon1() || !this.pokemon2()) return [];
    const other = pokemon === this.pokemon1() ? this.pokemon2() : this.pokemon1();
    return pokemon.types.filter(type => !other!.types.includes(type));
  }

  clearComparison() {
    this.selectedId1 = 0;
    this.selectedId2 = 0;
    this.pokemon1.set(null);
    this.pokemon2.set(null);
  }

  goBack() {
    this.router.navigate(['/pokemon/all']);
  }
}