// script.js - wires the buttons to api.js and ui.js
import { fetchBooks, login, addBook } from './api.js';
import { renderBooks, setMessage, setDisabled, getValue, clearValue } from './ui.js';

async function loadAndShowBooks() {
  setMessage('listMsg', 'Loading...');
  setDisabled('loadBtn', true);
  try {
    renderBooks(await fetchBooks());
    setMessage('listMsg', '');
  } catch (err) {
    setMessage('listMsg', `Error: ${err.message}`, 'error');
  } finally {
    setDisabled('loadBtn', false);
  }
}

document.getElementById('loadBtn').addEventListener('click', loadAndShowBooks);

document.getElementById('loginBtn').addEventListener('click', async () => {
  setDisabled('loginBtn', true);
  try {
    const user = await login(getValue('email'), document.getElementById('password').value);
    setMessage('loginMsg', `Logged in as ${user.name}`, 'ok');
    clearValue('password');
  } catch (err) {
    setMessage('loginMsg', `Error: ${err.message}`, 'error');
  } finally {
    setDisabled('loginBtn', false);
  }
});

document.getElementById('addBtn').addEventListener('click', async () => {
  setDisabled('addBtn', true);
  try {
    await addBook({
      title: getValue('title'),
      author: getValue('author'),
      price: Number(getValue('price')),
    });
    setMessage('addMsg', 'Book added!', 'ok');
    ['title', 'author', 'price'].forEach(clearValue);
    await loadAndShowBooks();
  } catch (err) {
    setMessage('addMsg', err.status === 401 ? 'Please log in first' : `Error: ${err.message}`, 'error');
  } finally {
    setDisabled('addBtn', false);
  }
});

loadAndShowBooks();
