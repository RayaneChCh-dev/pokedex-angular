import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, delay, tap, of } from 'rxjs';
import { Pokemon } from './donnees-pokemons/pokemon';

@Injectable({
  providedIn: 'root'
})
export class PokemonsService {
  private pokemonsUrl = 'api/pokemons';
  
  // Task 10: Loading state for spinner
  public isLoading = signal<boolean>(false);

  constructor(private http: HttpClient) { }

  getPokemons(): Observable<Pokemon[]> {
    this.isLoading.set(true);
    return this.http.get<Pokemon[]>(this.pokemonsUrl).pipe(
      delay(1000), // Simulate network delay
      tap(() => this.isLoading.set(false)),
      catchError(this.handleError('getPokemons', []))
    );
  }

  getPokemonById(id: number): Observable<Pokemon | undefined> {
    this.isLoading.set(true);
    const url = `${this.pokemonsUrl}/${id}`;
    return this.http.get<Pokemon>(url).pipe(
      delay(1000),
      tap(() => this.isLoading.set(false)),
      catchError(this.handleError<Pokemon>(`getPokemonById id=${id}`))
    );
  }

  searchPokemons(term: string): Observable<Pokemon[]> {
    if (!term.trim()) {
      return of([]);
    }
    return this.http.get<Pokemon[]>(`${this.pokemonsUrl}/?name=${term}`).pipe(
      catchError(this.handleError<Pokemon[]>('searchPokemons', []))
    );
  }

  updatePokemon(pokemon: Pokemon): Observable<Pokemon> {
    this.isLoading.set(true);
    const httpOptions = {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    };

    return this.http.put<Pokemon>(this.pokemonsUrl, pokemon, httpOptions).pipe(
      delay(1000),
      tap(() => this.isLoading.set(false)),
      catchError(this.handleError<Pokemon>('updatePokemon'))
    );
  }

  // Task 6: Add Pokemon
  addPokemon(pokemon: Pokemon): Observable<Pokemon> {
    this.isLoading.set(true);
    const httpOptions = {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    };

    return this.http.post<Pokemon>(this.pokemonsUrl, pokemon, httpOptions).pipe(
      delay(1000),
      tap(() => this.isLoading.set(false)),
      catchError(this.handleError<Pokemon>('addPokemon'))
    );
  }

  deletePokemon(id: number): Observable<Pokemon> {
    this.isLoading.set(true);
    const url = `${this.pokemonsUrl}/${id}`;
    const httpOptions = {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    };

    return this.http.delete<Pokemon>(url, httpOptions).pipe(
      delay(1000),
      tap(() => this.isLoading.set(false)),
      catchError(this.handleError<Pokemon>('deletePokemon'))
    );
  }

  getPokemonTypes(): string[] {
    return [
      'Plante',
      'Feu',
      'Eau',
      'Insecte',
      'Normal',
      'Electrik',
      'Poison',
      'Fée',
      'Vol',
      'Combat',
      'Psy'
    ];
  }

  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      this.isLoading.set(false);
      console.error(error);
      console.error(`${operation} failed: ${error.message}`);
      return of(result as T);
    };
  }
}