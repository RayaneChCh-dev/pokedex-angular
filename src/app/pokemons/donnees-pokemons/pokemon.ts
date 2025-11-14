export class Pokemon {
  id: number;
  name: string;
  hp: number;
  cp: number;
  picture: string;
  types: Array<string>;
  rarity: number; // Task 2: Added rarity field (1-5 stars)
  created: Date;

  constructor(
    name: string = 'Entrer un nom...',
    hp: number = 100,
    cp: number = 10,
    picture: string = 'https://assets.pokemon.com/assets/cms2/img/pokedex/detail/xxx.png',
    types: string[] = ['Normal'],
    rarity: number = 1,
    created: Date = new Date()
  ) {
    this.id = 0;
    this.name = name;
    this.hp = hp;
    this.cp = cp;
    this.picture = picture;
    this.types = types;
    this.rarity = rarity;
    this.created = created;
  }
}