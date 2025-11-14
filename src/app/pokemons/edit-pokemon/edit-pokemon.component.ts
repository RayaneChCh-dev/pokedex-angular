import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Pokemon } from '../donnees-pokemons/pokemon';
import { PokemonsService } from '../pokemons.service';
import { FormPokemonComponent } from './form-pokemon.component';

@Component({
  selector: 'app-edit-pokemon',
  standalone: true,
  imports: [CommonModule, FormPokemonComponent],
  templateUrl: './edit-pokemon.component.html',
  styleUrls: ['./edit-pokemon.component.css']
})
export class EditPokemonComponent implements OnInit {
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
}