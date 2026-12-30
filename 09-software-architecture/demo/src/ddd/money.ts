// Value object: immutable, compared by value, and always valid.
export class Money {
  readonly cents: number;
  readonly currency: string;

  private constructor(cents: number, currency: string) {
    this.cents = cents;
    this.currency = currency;
  }

  static of(cents: number, currency: string): Money {
    if (!Number.isSafeInteger(cents) || cents < 0) throw new RangeError("Invalid amount");
    return new Money(cents, currency);
  }

  add(other: Money): Money {
    if (other.currency !== this.currency) throw new Error("Currencies differ");
    return Money.of(this.cents + other.cents, this.currency);
  }

  times(quantity: number): Money {
    if (!Number.isInteger(quantity) || quantity < 1) throw new RangeError("Invalid quantity");
    return Money.of(this.cents * quantity, this.currency);
  }
}
