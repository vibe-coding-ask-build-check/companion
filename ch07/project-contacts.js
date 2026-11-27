const contacts = [];

function addContact(name, phone) {
  contacts.push({ name: name, phone: phone });
  console.log(`Added ${name}.`);
}

function findContact(name) {
  for (const person of contacts) {
    if (person.name === name) {
      return person;
    }
  }
  return null;
}

function listContacts() {
  console.log(`You have ${contacts.length} contacts:`);
  for (const person of contacts) {
    console.log(`- ${person.name}: ${person.phone}`);
  }
}

addContact("Maya", "555-0142");
addContact("Dev", "555-0178");
addContact("Sam", "555-0110");
listContacts();

const found = findContact("Dev");
if (found !== null) {
  console.log(`Found Dev: ${found.phone}`);
}
console.log(findContact("Taylor"));
