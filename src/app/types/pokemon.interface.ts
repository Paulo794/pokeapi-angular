export interface PokemonResult {
  name: string;
  url:string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonResult[];
}

export interface PokemonType {
  name: string;
  url: string;
}

export interface PokemonTypeSlot {
  slot: number;
  type: PokemonType;
}

export interface PokemonSprites {
  front_default: string;
  other: {
    'official-artwork': {
      front_default: string;
    };
  };
}

export interface PokemonDetailResponse {
  id: number;
  name: string;
  types: PokemonTypeSlot[];
  sprites: PokemonSprites;
}

export interface PokemonDetail {
  id: string;
  name: string;
  imageUrl: string;
  types: PokemonTypeSlot[];
}
