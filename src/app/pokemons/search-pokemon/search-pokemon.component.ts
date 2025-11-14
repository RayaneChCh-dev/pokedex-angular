import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, debounceTime, distinctUntilChanged, switchMap, of } from 'rxjs';
import { Pokemon } from '../donnees-pokemons/pokemon';
import { PokemonsService } from '../pokemons.service';
import { PokemonTypeColorPipe } from '../pipes/pokemon-type-color.pipe';
import { RarityStarsPipe } from '../pipes/rarity-stars.pipe';

@Component({
  selector: 'app-search-pokemon',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    PokemonTypeColorPipe,
    RarityStarsPipe
  ],
  templateUrl: './search-pokemon.component.html',
  styleUrls: ['./search-pokemon.component.css']
})
export class SearchPokemonComponent {
  searchTerm = '';
  searchResults = signal<Pokemon[]>([]);
  isSearching = false;
  private searchTerms = new Subject<string>();

  constructor(
    private pokemonsService: PokemonsService,
    private router: Router
  ) {
    this.searchTerms.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((term: string) => {
        if (term.trim() === '') {
          return of([]);
        }
        this.isSearching = true;
        return this.pokemonsService.searchPokemons(term);
      })
    ).subscribe(results => {
      this.searchResults.set(results);
      this.isSearching = false;
    });
  }

  onSearch() {
    this.searchTerms.next(this.searchTerm);
  }

  clearSearch() {
    this.searchTerm = '';
    this.searchResults.set([]);
  }

  goToPokemon(pokemon: Pokemon) {
    this.router.navigate(['/pokemon', pokemon.id]);
    this.clearSearch();
  }
}