import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Pokemon } from '../donnees-pokemons/pokemon';
import { PokemonsService } from '../pokemons.service';
import { PokemonTypeColorPipe } from '../pipes/pokemon-type-color.pipe';
import { RarityStarsPipe } from '../pipes/rarity-stars.pipe';

@Component({
  selector: 'app-detail-pokemon',
  standalone: true,
  imports: [
    CommonModule,
    PokemonTypeColorPipe,
    RarityStarsPipe
  ],
  templateUrl: './detail-pokemon.component.html',
  styleUrls: ['./detail-pokemon.component.css']
})
export class DetailPokemonComponent implements OnInit {
  pokemon = signal<Pokemon | undefined>(undefined);
  isLoading = signal<boolean>(false);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private pokemonsService: PokemonsService
  ) {}

  ngOnInit() {
    const pokemonId = +this.route.snapshot.paramMap.get('id')!;
    this.isLoading = this.pokemonsService.isLoading;
    
    this.pokemonsService.getPokemonById(pokemonId).subscribe(pokemon => {
      this.pokemon.set(pokemon);
    });
  }

  goBack() {
    this.router.navigate(['/pokemon/all']);
  }

  goToEdit() {
    if (this.pokemon()) {
      this.router.navigate(['/pokemon/edit', this.pokemon()!.id]);
    }
  }

  deletePokemon() {
    if (this.pokemon()) {
      const confirmDelete = confirm(`Êtes-vous sûr de vouloir supprimer ${this.pokemon()!.name} ?`);
      if (confirmDelete) {
        this.pokemonsService.deletePokemon(this.pokemon()!.id).subscribe(() => {
          this.router.navigate(['/pokemon/all']);
        });
      }
    }
  }
}