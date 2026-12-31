export type Battle = {
  id : number;
  name : string;
  year: number;
  opponent : string;
  outcome:"Victory"|"Defeat"|"Stalemate";
}