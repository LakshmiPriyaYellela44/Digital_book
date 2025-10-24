const bookSelection = document.getElementById('book-selection');
const bookContent = document.getElementById('book-content');
const bookTitle = document.getElementById('book-title');
const contentDisplay = document.getElementById('content');
const backBtn = document.getElementById('back-btn');

// Fetch and show all books initially
function loadBooks() {
  const xhr = new XMLHttpRequest();
  xhr.open('GET', '/books', true);
  xhr.onload = function() {
    if (xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      displayBooks(data.books);
    }
  };
  xhr.send();
}

// Display book list
function displayBooks(books) {
  bookSelection.innerHTML = '';
  books.forEach(book => {
    const div = document.createElement('div');
    div.classList.add('book');
    div.innerHTML = `<img src="${book.image}" alt="${book.title}"><p>${book.title}</p>`;
    div.addEventListener('click', () => openBook(book));
    bookSelection.appendChild(div);
  });
}

// Show book content
function openBook(book) {
  bookContent.classList.remove('hidden', 'show');
  bookContent.classList.add('fade');
  setTimeout(() => {
    bookTitle.textContent = book.title;
    contentDisplay.textContent = book.content;
    bookSelection.style.display = 'none';
    bookContent.classList.add('show');
  }, 200);
}

// Back button
backBtn.addEventListener('click', () => {
  bookContent.classList.remove('show');
  setTimeout(() => {
    bookContent.classList.add('hidden');
    bookSelection.style.display = 'flex';
  }, 300);
});

// Filter by category
document.querySelectorAll('.dropdown-content a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const category = link.getAttribute('data-category');
    filterBooks(category);
  });
});

function filterBooks(category) {
  const xhr = new XMLHttpRequest();
  xhr.open('GET', '/books', true);
  xhr.onload = function() {
    if (xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      let filtered = data.books;
      if (category !== 'all') filtered = data.books.filter(b => b.category === category);
      displayBooks(filtered);
    }
  };
  xhr.send();
}

// Initialize
loadBooks();
