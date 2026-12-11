// Part 1 - run with: node part1/books.js
const books = [
  { title: 'Calculus Made Easy', author: 'S. Thompson', price: 3500, status: 'available' },
  { title: 'Intro to Algorithms', author: 'T. Cormen', price: 8000, status: 'available' },
  { title: 'Clean Code', author: 'R. Martin', price: 6000, status: 'sold' },
  { title: 'Database Systems', author: 'R. Elmasri', price: 5000, status: 'available' },
  { title: 'Networking Basics', author: 'A. Tanenbaum', price: 4500, status: 'sold' },
];

const available = books.filter((b) => b.status === 'available');
const titles = books.map((b) => b.title);
const total = available.reduce((sum, b) => sum + b.price, 0);
console.log('Available:', available.map((b) => b.title));
console.log('Titles:', titles);
console.log('Total price of available books:', total);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function loadBooks() {
  await wait(1000);
  return books;
}

loadBooks().then((b) => console.log(`Loaded ${b.length} books after 1s`));
