# Mini Digital Book Library

A simple and elegant **Digital Book Library** built using **HTML, CSS, JavaScript (AJAX)**, and **Node.js (no frameworks)**.  
This project lets you explore books with smooth transitions, without reloading the page, and includes a responsive design with dropdown filters.

---

##  Features

**Responsive Design** — works smoothly on desktop and mobile  
**Header with Dropdown Menu** — filter books by category (Sci-Fi, Fiction, Fantasy, etc.)  
**Animated Page Transitions** — open and close books smoothly without reload  
**AJAX-Based Navigation** — dynamically fetches book data using `XMLHttpRequest`  
**Attractive Background and Theme** — a digital library-style look  
**Footer & Logo Support** — gives a polished app-like feel  
**No External Libraries** — uses only Node.js core modules  

---

##  Project Structure


How to Run the Project

### 1️ **Install Node.js**
Make sure you have Node.js installed.  
Check version:
```bash
node -v

Run the Server

In your project folder (where server.js exists), open the terminal and run:

node server.js


You should see:

Server running at http://localhost:3000

View in Browser

Open your browser and go to:

http://localhost:3000


Adding Your Own Books

You can easily add new books by editing the file:

data/books.json

{
  "books": [
    {
      "id": 4,
      "title": "New Adventures",
      "image": "images/newbook.jpg",
      "category": "fiction",
      "content": "An epic tale of discovery and courage."
    }
  ]
}


Technologies Used

Frontend: HTML5, CSS3, JavaScript (AJAX)

Backend: Node.js (built-in HTTP, FS, Path modules)

No Frameworks or Libraries

Animations: Pure CSS transitions