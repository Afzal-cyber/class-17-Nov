class Ani {
    constructor (aniName,food){
        this.aniName = aniName;
        this.food = food;
    }

    start () {
        return  "Eats!";
    }
}

class OthAni  extends Ani {
    constructor (aniName,food,eatsLess) {
        super (aniName,food)
        this.eatsLess = eatsLess;
    }
    start() {
        return ("Eats")
    }
}

let A1 = new OthAni ("Bear","Fish",true);
let A2 = new Ani("Shark","Humans")
let A3 = new Ani("Gorrila","Banana")

console.log(A1);