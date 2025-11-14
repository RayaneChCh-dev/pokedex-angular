import { Component, OnInit, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Pokemon } from '../donnees-pokemons/pokemon';
import { PokemonsService } from '../pokemons.service';
import { BorderCardDirective } from '../directives/border-card.directive';
import { RarityColorDirective } from '../directives/rarity-color.directive';
import { PokemonTypeColorPipe } from '../pipes/pokemon-type-color.pipe';
import { RarityStarsPipe } from '../pipes/rarity-stars.pipe';
import { SearchPokemonComponent } from '../search-pokemon/search-pokemon.component';

@Component({
  selector: 'app-pokemons',
  standalone: true,
  imports: [
    CommonModule,
    BorderCardDirective,
    RarityColorDirective,
    PokemonTypeColorPipe,
    RarityStarsPipe,
    SearchPokemonComponent
  ],
  templateUrl: './pokemons.component.html',
  styleUrls: ['./pokemons.component.css']
})
export class PokemonsComponentTs implements OnInit {
  pokemons = signal<Pokemon[]>([]);
  selectedRarity = signal<number | null>(null);
  isLoading = signal<boolean>(false);

  // Task 13: Computed signal for filtered pokemons by rarity
  filteredPokemons = computed(() => {
    const rarity = this.selectedRarity();
    if (rarity === null) {
      return this.pokemons();
    }
    return this.pokemons().filter(p => p.rarity === rarity);
  });

  constructor(
    private pokemonsService: PokemonsService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadPokemons();
    // Subscribe to loading state from service
    this.isLoading = this.pokemonsService.isLoading;
  }

  loadPokemons() {
    this.pokemonsService.getPokemons().subscribe(pokemons => {
      this.pokemons.set(pokemons);
    });
  }

  // Task 13: Filter pokemons by rarity
  filterByRarity(rarity: number | null) {
    this.selectedRarity.set(rarity);
  }

  goToPokemon(pokemon: Pokemon) {
    this.router.navigate(['/pokemon', pokemon.id]);
  }

  goToAddPokemon() {
    this.router.navigate(['/pokemon/add']);
  }
}