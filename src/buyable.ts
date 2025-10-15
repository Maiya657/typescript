export default interface Buyable {
  readonly id: number,
  readonly name: string,
  readonly englishname: string, 
  readonly year: number,
  readonly country: string,
  readonly slogan: string,
  readonly genre: string,
  readonly time: string,
  readonly price: number,
  readonly discount: number, 
}