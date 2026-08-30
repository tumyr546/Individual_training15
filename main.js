const players = [
{ id: "player-1", name: "Mango", timePlayed: 310, points: 54, online: false, age: 25 },
{ id: "player-2", name: "Poly", timePlayed: 470, points: 92, online: true, age: 22 },
{ id: "player-3", name: "Kiwi", timePlayed: 230, points: 48, online: true, age: 12 },
{ id: "player-4", name: "Ajax", timePlayed: 150, points: 71, online: false, age: 14 },
{ id: "player-5", name: "Chelsy", timePlayed: 80, points: 48, online: true, age: 15 },
];

const sortedByPoints = [...players].sort((a, b) => a.points - b.points);

console.log(sortedByPoints);

const sortedByNameDesc = [...players].sort((a, b) => b.name.localeCompare(a.name));
console.log(sortedByNameDesc)
const sortedByAgeDesc = [...players].sort((a, b) => b.age - a.age);
console.log(sortedByAgeDesc)

