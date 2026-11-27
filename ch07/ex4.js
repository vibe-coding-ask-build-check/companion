const contacts = [];

function addContact(name, phone) {
  contacts.push({ name: name, phone: phone });
}

function deleteContact(name) {
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].name === name) {
      contacts.splice(i, 1);
      console.log(`Deleted ${name}.`);
      return true;
    }
  }
  console.log(`No contact called ${name}.`);
  return false;
}

function countContacts() {
  return contacts.length;
}

addContact("Maya", "555-0142");
addContact("Dev", "555-0178");
addContact("Sam", "555-0110");
deleteContact("Dev");
deleteContact("Taylor");
console.log(`Contacts left: ${countContacts()}`);
