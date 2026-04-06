import { Component, OnInit, inject } from '@angular/core';
import { PokeAPI } from '../../services/poke-api';
import {PokemonDetail,PokemonDetailResponse,} from '../../types/pokemon.interface';
import { CommonModule } from '@angular/common';
import { forkJoin, map, switchMap } from 'rxjs';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements OnInit {
  private pokeApiService = inject(PokeAPI);
  allPokemons: PokemonDetail[] = []; // Master list of all pokemons
  pokemonsList: PokemonDetail[] = []; // List displayed on screen

  ngOnInit(): void {
    this.pokeApiService
      .getPokemon()
      .pipe(
        switchMap((response) => {
          const detailObservables = response.results.map((pokemon) =>
            this.pokeApiService.getPokemonDetailByUrl(pokemon.url)
          );
          return forkJoin(detailObservables);
        }),
        map((details: PokemonDetailResponse[]) => {
          return details.map((detail: PokemonDetailResponse) => ({
            id: detail.id.toString(),
            name: detail.name,
            imageUrl:
              detail.sprites.other['official-artwork'].front_default ||
              detail.sprites.front_default,
            types: detail.types,
          }));
        })
      )
      .subscribe((detailedPokemons: PokemonDetail[]) => {
        this.allPokemons = detailedPokemons;
        this.pokemonsList = detailedPokemons; // Initialize displayed list with all pokemons
      });
  }

  search(event: Event): void {
    const searchTerm = (event.target as HTMLInputElement).value.toLowerCase();
    if (searchTerm === '') {
      this.pokemonsList = this.allPokemons;
    } else {
      this.pokemonsList = this.allPokemons.filter(pokemon =>
        pokemon.name.toLowerCase().includes(searchTerm)
      );
    }
  }
}
