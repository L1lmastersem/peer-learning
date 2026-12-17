class Yam {
    #price;
    #origin;

    constructor(yamType, yamColor, yamAmount) {
        this.yamType = yamType;
        this.yamColor = yamColor;
        this.yamAmount = yamAmount;
    }

    set price(value) {
        this.#price = value;
    }

    set origin(value) {
        this.#origin = value;
    }

    info() {
        return `${this.yamType} (${this.yamColor}): ${this.yamAmount}, ${this.#price} euro, ${this.#origin}`;
    }
}

const yams = [
    new Yam("cassave", "white", 20),
    new Yam("sweet potato", "orange", 15),
    new Yam("ube", "purple", 12),
    new Yam("taro", "white", 10),
    new Yam("wild yams", "white", 8),
];

let i = 0;
const yamList = document.getElementById("yam-list");

while (i < yams.length) {
    const yam = yams[i];
    yam.price = 3;
    yam.origin = "Ghana";
    yamList.append(yam.info());
    i++;
}