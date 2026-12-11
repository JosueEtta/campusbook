// ui.js - everything that draws on the page
const $ = (id) => document.getElementById(id);

export function setMessage(id, text, type = '') {
  const el = $(id);
  el.textContent = text;
  el.className = `msg ${type}`;
}

export function renderBooks(books) {
  const list = $('bookList');
  list.innerHTML = '';
  if (books.length === 0) {
    list.innerHTML = '<li>No books yet.</li>';
    return;
  }
  for (const b of books) {
    const li = document.createElement('li');
    // textContent (not innerHTML) so seller-entered text can never inject HTML
    const strong = document.createElement('strong');
    strong.textContent = b.title;
    const rest = document.createElement('span');
    rest.textContent = ` by ${b.author} - ${b.price} `;
    const status = document.createElement('span');
    status.textContent = `(${b.status})`;
    status.className = `status-${b.status}`;
    li.append(strong, rest, status);
    list.appendChild(li);
  }
}

export const setDisabled = (id, value) => { $(id).disabled = value; };
export const getValue = (id) => $(id).value.trim();
export const clearValue = (id) => { $(id).value = ''; };
