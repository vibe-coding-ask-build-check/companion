const friend = {
  name: "Maya",
  phone: "555-0142",
  birthdayMonth: 6,
  likesSpicyFood: true
};
console.log(friend.name);
console.log(`${friend.name}'s number is ${friend.phone}`);
friend.phone = "555-0199";
friend.city = "Montreal";
console.log(friend);
