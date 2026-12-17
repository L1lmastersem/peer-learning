class Sneaker {
  #naam;
  #prijs;
  #voorraad;

  constructor(naam, prijs, voorraad) {
    this.#naam = naam;
    this.#prijs = prijs;
    this.#voorraad = voorraad;
  }

  pasAan() {
    this.#prijs = this.#prijs - 10;
    this.#voorraad = this.#voorraad + 5;
  }

  toon() {
    console.log(this.#naam, this.#prijs, this.#voorraad);
  }
}

const sneakers = [
  new Sneaker("Runner", 100, 5),
  new Sneaker("Street", 80, 12),
  new Sneaker("Court", 120, 3),
  new Sneaker("Trail", 150, 7),
  new Sneaker("Classic", 60, 20),
  new sneaker ("Cross-trainers", 90, 15),
  new sneaker ("slip-ons",70, 10)
];

console.log("VOOR (naam, prijs, voorraad)");
for (const sneaker of sneakers) {
  sneaker.toon();
}

for (const sneaker of sneakers) {
  sneaker.pasAan();
}

console.log("NA (naam, prijs, voorraad)");
for (const sneaker of sneakers) {
  sneaker.toon();
}

console.log("NA (naam, prijs, voorraad)");
for (const sneaker of sneakers) {
  sneaker.pasAan();
}