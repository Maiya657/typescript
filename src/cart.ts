import Buyable from "./buyable";

export default class Cart {
  private _items: Buyable[] = [];

  add(item: Buyable): void {
    this._items.push(item);
  }

  get items(): Buyable[] {
    return [...this._items];
  }

  totalAmountWithoutDiscount(): number {
    return this.items.reduce(
      (accumulator: number, currentValue: Buyable): number => currentValue.price + accumulator, 0
    );
  }

  totalAmountWithDiscount(discount: number): number {
    if (discount <= 0 || discount > 1) {
      discount = 0;
    }
    return this.items.reduce(
      (accumulator: number, currentValue: Buyable): number => currentValue.price + accumulator, 0
    ) * (1 - discount);  
  }

  deleteItem(id: number): void {
    const indexToDelete = this._items.findIndex((obj: Buyable) => obj.id === id);

    if (indexToDelete !== -1) {
      this._items.splice(indexToDelete, 1);
    }
  }
}