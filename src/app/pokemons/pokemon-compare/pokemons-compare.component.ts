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
  templateUrl: './pokemons-compare.component.html',
  styleUrls: ['./pokemons-compare.component.css']
})
export class PokemonCompareComponent implements OnInit {
  allPokemons = signal<Pokemon[]>([]);
  pokemon1 = signal<Pokemon | null>(null);
  pokemon2 = signal<Pokemon | null>(null);
  
  // IMPORTANT: Maintenant ce sont des numbers pour correspondre à [ngValue]
  selectedId1: number = 0;
  selectedId2: number = 0;

  constructor(
    private pokemonsService: PokemonsService,
    private router: Router
  ) {}

  ngOnInit() {
    console.log('🚀 Component initialized');
    this.pokemonsService.getPokemons().subscribe(pokemons => {
      console.log('📦 Pokemons loaded:', pokemons.length, pokemons);
      this.allPokemons.set(pokemons);
    });
  }

  onPokemon1Change() {
    console.log('🔍 Pokemon 1 changed - selectedId1:', this.selectedId1, 'Type:', typeof this.selectedId1);
    
    if (this.selectedId1 > 0) {
      console.log('✅ Fetching pokemon with ID:', this.selectedId1);
      this.pokemonsService.getPokemonById(this.selectedId1).subscribe(pokemon => {
        console.log('🎯 Pokemon 1 received:', pokemon);
        this.pokemon1.set(pokemon || null);
        console.log('📌 Pokemon 1 signal set:', this.pokemon1());
      }, error => {
        console.error('❌ Error fetching pokemon 1:', error);
      });
    } else {
      console.log('⚠️ ID is 0, clearing pokemon 1');
      this.pokemon1.set(null);
    }
  }

  onPokemon2Change() {
    console.log('🔍 Pokemon 2 changed - selectedId2:', this.selectedId2, 'Type:', typeof this.selectedId2);
    
    if (this.selectedId2 > 0) {
      console.log('✅ Fetching pokemon with ID:', this.selectedId2);
      this.pokemonsService.getPokemonById(this.selectedId2).subscribe(pokemon => {
        console.log('🎯 Pokemon 2 received:', pokemon);
        this.pokemon2.set(pokemon || null);
        console.log('📌 Pokemon 2 signal set:', this.pokemon2());
      }, error => {
        console.error('❌ Error fetching pokemon 2:', error);
      });
    } else {
      console.log('⚠️ ID is 0, clearing pokemon 2');
      this.pokemon2.set(null);
    }
  }

  getWinner(stat: 'hp' | 'cp' | 'rarity'): 'left' | 'right' | 'tie' | null {
    if (!this.pokemon1() || !this.pokemon2()) {
      return null;
    }
    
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
    console.log('🧹 Clearing comparison');
    this.selectedId1 = 0;
    this.selectedId2 = 0;
    this.pokemon1.set(null);
    this.pokemon2.set(null);
  }

  goBack() {
    console.log('⬅️ Going back');
    this.router.navigate(['/pokemon/all']);
  }
}