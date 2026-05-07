class Node {
  constructor(value) {
    this.value = value;
    this.nextNode = null;
  }
}
class LinkedList {
  constructor() {
    this.headNode = null;
  }
  append(value) {
  const newNode = new Node(value);

  // if list is empty
  if (!this.headNode) {
    this.headNode = newNode;
    return;
  }

  // otherwise walk to the end
  let current = this.headNode;

  while (current.nextNode) {
    current = current.nextNode;
  }

  current.nextNode = newNode;
}

prepend(value) {
  const newNode = new Node(value);

  newNode.nextNode = this.headNode;
  this.headNode = newNode;
}

size() {
  let count = 0;
  let current = this.headNode;

  while (current) {
    count++;
    current = current.nextNode;
  }

  return count;
}

head() {
  return this.headNode ? this.headNode.value : undefined;
}
tail() {
  if (!this.headNode) return undefined;

  let current = this.headNode;

  while (current.nextNode) {
    current = current.nextNode;
  }

  return current.value;
}

at(index) {
  let current = this.headNode;
  let i = 0;

  while (current) {
    if (i === index) return current.value;

    current = current.nextNode;
    i++;
  }

  return undefined;
}

pop() {
  if (!this.headNode) return undefined;

  const value = this.headNode.value;
  this.headNode = this.headNode.nextNode;

  return value;
}

contains(value) {
  let current = this.headNode;

  while (current) {
    if (current.value === value) return true;

    current = current.nextNode;
  }

  return false;
}

toString() {
  let current = this.headNode;
  let result = "";

  while (current) {
    result += `( ${current.value} ) -> `;
    current = current.nextNode;
  }

  return result + "null";
}
toString() {
  let current = this.headNode;
  let result = "";

  while (current) {
    result += `( ${current.value} ) -> `;
    current = current.nextNode;
  }

  return result + "null";
}
}
const list = new LinkedList();

list.append("dog");
list.append("cat");

list.prepend("hamster");


console.log(list);
console.log(list.size());
console.log(list.head());
console.log(list.tail());
console.log(list.at(0));
console.log(list.at(1));
console.log(list.at(2));
console.log(list.at(10)); // should be undefined
console.log(list.toString());