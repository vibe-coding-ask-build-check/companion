const contacts = [
  { name: "Maya", phone: "555-0142" },
  { name: "Dev", phone: "555-0178" },
  { name: "Sam", phone: "555-0110" }
];

// Finds a contact no matter how the name is capitalised or spaced.
function findContact(name) {
  const wanted = name.trim().toLowerCase();
  for (const person of contacts) {
    if (person.name.toLowerCase() === wanted) {
      return person;
    }
  }
  return null;
}

console.log(findContact("dev"));
console.log(findContact("  MAYA "));
console.log(findContact("Taylor"));
