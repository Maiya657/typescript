import Buyable from "./buyable";

export default class Movie implements Buyable {
  constructor(
    readonly id: number,
    readonly name: string,
    readonly englishname: string, 
    readonly year: number,
    readonly country: string,
    readonly slogan: string,
    readonly genre: string,
    readonly time: string,
    readonly price: number = 0,
    readonly discount: number = 0,    
  ){}
}