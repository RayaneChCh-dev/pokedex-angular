import { Routes } from '@angular/router';
import { PokemonsComponentTs } from './pokemons/list-pokemons/pokemons.component';
import { DetailPokemonComponent } from './pokemons/detail-pokemon/detail-pokemon.component';
import { EditPokemonComponent } from './pokemons/edit-pokemon/edit-pokemon.component';
import { AddPokemonComponent } from './pokemons/add-pokemon/add-pokemon.component';
import { PokemonCompareComponent } from './pokemons/pokemon-compare/pokemons-compare.component';
import { LoginComponent } from './auth/login/login.component';
import { NotFoundComponent } from './shared/components/not-found.component';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: 'pokemon/all', pathMatch: 'full' },
  { path: 'pokemon/all', canActivate: [authGuard], component: PokemonsComponentTs },
  { path: 'pokemon/add', canActivate: [authGuard], component: AddPokemonComponent },
  { path: 'pokemon/compare', canActivate: [authGuard], component: PokemonCompareComponent },
  { path: 'pokemon/edit/:id', canActivate: [authGuard], component: EditPokemonComponent },
  { path: 'pokemon/:id', canActivate: [authGuard], component: DetailPokemonComponent },
  // Task 11: 404 Not Found route
  { path: '**', component: NotFoundComponent }
];