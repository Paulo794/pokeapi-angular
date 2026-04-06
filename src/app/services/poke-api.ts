import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import {
  PokemonDetailResponse,
  PokemonListResponse,
} from '../types/pokemon.interface';

@Injectable({
  providedIn: 'root',
})
export class PokeAPI {
  private http = inject(HttpClient);
  private apiUrl = 'https://pokeapi.co/api/v2/pokemon?limit=1025';

  getPokemon(): Observable<PokemonListResponse> {
    return this.http.get<PokemonListResponse>(this.apiUrl);
  }

  getPokemonDetailByUrl(url: string): Observable<PokemonDetailResponse> {
    return this.http.get<PokemonDetailResponse>(url);
  }
}
