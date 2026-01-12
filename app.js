
//constructor
// function Actor(fname, lname, age) {
//     this.fname = fname
//     this.lname = lname
//     this.age = age
//     this.ShowInfos = () => {
//         console.log(`--Actor's information: ${fname} ${lname} - ${age} years old.`)
//     }
// }

// let actor1 = new Actor("Stephane", "Boska", 28)
// let actor2 = new Actor('Junior', 'Tsala', 27)

// // actor1.ShowInfos()
// // // actor2.ShowInfos()
// // console.log(actor2.lname)

// //constructor
// function Movie(title, year, actors){
//     this.title = title,
//     this.year = year,
//     this.actors = actors
// }

// let Movie1 = new Movie("The Lord of Rings", 1997, actor1)
// console.table(Movie1)

// console.table("----------------------------------------")

// class Actor {
//     constructor(fname, lname, age) {
//         this.fname = fname
//         this.lname = lname
//         this.age = age
//     }
//     ShowInfos() {
//         console.log(`--Actor's information: ${this.fname} ${this.lname} - ${this.age} years old.`)
//     }
// }

// let actor1 = new Actor("Stephane", "Boska", 28)
// let actor2 = new Actor('Junior', 'Tsala', 27)
// actor1.ShowInfos()
// console.log(actor2.lname)
// console.table("----------------------------------------")

class Animal {
    constructor(name, nbFeet, weight, cry) {
        this.name = name
        this.nbFeet = nbFeet
        this.weight = weight
        this.cry = cry
    }
    Animalcry(){
        console.log(`This animal (${this.name}) cry is: ${this.cry}`)
    }
}

let dog = new Animal("Dog", 4, 10.72, "wof wof!!")
dog.Animalcry()

class Bird extends Animal{
    constructor(name, nbFeet, weight, cry, wings){
        super (name, nbFeet, weight, cry)//appeler les propriétés de la classe parent
        this.wings = wings
    }
    fly(){
        console.log(`I fly through the sky with my ${this.weight}Kg.`)
    }
}

let Falcon = new Bird("Falcon", 2, 3.822, true, true)
console.table(Falcon)
Falcon.fly()