const guests = ["ANTONY", "CICERO", "CASSIUS", "CLEOPATRA"];
guests.unshift("BRUTUS");
//by using guests[0] and seeing the return for position [0]
guests.push("AUGUSTUS", "LUCIA");
const spartacusIndex = guests.indexOf("SPARTACUS");
//spartacusIndex return value should be -1 if he isn't on the list
guests.indexOf("CASSIUS"); //3
guests.splice(3, 1);
const specialInvite = guests.slice(0, 3);
const bestGuest = guests.splice(0, 1);
const otherGuests = guests.slice(1);
otherGuests.sort();
const sortedGuests = bestGuest.concat(otherGuests);
