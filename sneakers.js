class Sneaker {
  #naam;
  #prijs;
  #voorraad;
  #kleur;
  #zool;
  constructor(naam, prijs, voorraad, kleur, zool) {
    this.#naam = naam;
    this.#prijs = prijs;
    this.#voorraad = voorraad;
    this.#kleur = kleur;
    this.#zool = zool;
  }

  pasAan() {
    this.#prijs = this.#prijs - 10;
    this.#voorraad = this.#voorraad + 5;
  }

  toon() {
    console.log(this.#naam, this.#prijs, this.#voorraad, this.#kleur, this.#zool);
  }
}

const sneakers = [
  new Sneaker("Runner", 100, 5, "Rood", "Rubber"),
  new Sneaker("Street", 80, 12, "Zwart", "Inleg"),
  new Sneaker("Court", 120, 3, "OffWit", "MemoryFoam"),
  new Sneaker("Trail", 150, 7, "GeeligeBruin", "Rubber"),
  new Sneaker("Classic", 60, 20, "Blauwig", "Canvas"),
  new Sneaker("Nike", 30, 40, "groen", "metaal"),
];

console.log("VOOR (naam, prijs, voorraad, kleur, zool)");
for (const sneaker of sneakers) {
  sneaker.toon();
}

for (const sneaker of sneakers) {
  sneaker.pasAan();
}

console.log("NA (naam, prijs, voorraad, kleur, zool)");
for (const sneaker of sneakers) {
  sneaker.toon();
}