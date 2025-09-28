/* Classes are a concise way to create objects and deal with inheritance compared to constructor functions.
They encapsulate data and functions too
an example of this is;*/
class animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(`${this.name} makes a sound.`);
  }
}

const dog = new animal("Tyson");
dog.speak();
// it would then desplay Tyson makes a sound