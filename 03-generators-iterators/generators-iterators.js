function createCounterIterator(max) {
  let count = 0;
  return {
    next() {
      if (count < max) {
        count++;
        return { value: count, done: false };
      }
      return { value: undefined, done: true };
    }
  };
}
const counter = createCounterIterator(3);
console.log(counter.next());
console.log(counter.next());
console.log(counter.next());
console.log(counter.next());

function* countGenerator(max)
 {
  let count = 1;
  while (count <= max) {
    yield count;
    count++;
  }
}

const gen = countGenerator(3);
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
for (const num of countGenerator(5)) {
  console.log("for...of value:", num);
}

function* idGenerator() {
  let id = 1;
  while (true) {
    yield id++;
  }
}
const ids = idGenerator();
console.log(ids.next().value);
console.log(ids.next().value);
console.log(ids.next().value);

const collection = {
  items: ["JS", "CSS", "HTML"],
  [Symbol.iterator]: function* () {
    for (const item of this.items) {
      yield item;
    }
  }
};

for (const item of collection) {
  console.log("custom iterable:", item);
}

console.log([...collection]);

function* chatGenerator() {
  const name = yield "What is your name?";
  const age = yield `Hello ${name}, what is your age?`;
  yield `${name} is ${age} years old`;
}

const chat = chatGenerator();
console.log(chat.next().value);
console.log(chat.next("Nabiha").value);
console.log(chat.next("21").value);

module.exports = { createCounterIterator, countGenerator, idGenerator, collection };
