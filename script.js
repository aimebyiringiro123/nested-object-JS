//nested object = object inside of other object.
//                allows you to represent more complex data strucures.
//                child objects is enclosed by parent objects.

const person = {
    fullName: "Aime Arson",
    age: 21,
    isStudent: true,
    hobbies: ["basketball", "karate", "swim"],
    address: {
        street: "kk170",
        city: "kigali",
        country: "Rwanda"
    }
}

console.log(`name: ${person.fullName}`)
console.log(`country: ${person.address.country}`)

for(const properties in person.address){  //for each loop to display the properties of address object
    console.log(person.address[properties]);
}
console.log("---example2--------")
console.log()
// another example 

class User{
    constructor(name, age, ...address){
        this.name = name
        this.age = age
        this.address = new Address(...address)
    }
}

class Address{
    constructor(street, city, country){
        this.street = street
        this.city = city
        this.country = country
    }
}

const user1 = new User("Byiringiro", 20, "kk189", 
                                         "kigali", 
                                         "Rwanda")

const user2 = new User("Iradukunda", 25, "kk170", 
                                         "london", 
                                         "England");

console.log(`      name: ${user1.name}
             age: ${user1.age}
             street: ${user1.address.street}
             city: ${user1.address.city}
             country: ${user1.address.country}`)

             console.log("====================================")


//Arrays of objectc

const fruits = [{name: "apple", color: "green"},
                {name: "strawberry", color: "red"},
                {name: "banana", color: "yellow"},
                {name: "coconut", color: "white"}
]

fruits.forEach(fruits => console.log(fruits.name))
 
                                        