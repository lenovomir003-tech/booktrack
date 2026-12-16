let books = JSON.parse(localStorage.getItem("my-books-v2"));

if (books === null) {
  books = [
    { title: "Atomic Habits", author: "James Clear", status: "Want to Read" },
    { title: "The Alchemist", author: "Paulo Coelho", status: "Want to Read" }
  ];
}

function saveBooks() {
  localStorage.setItem("my-books-v2", JSON.stringify(books));
}

function countStatus(status) {
  return books.filter((book) => book.status === status).length;
}

if (document.getElementById("count-want")) {
  document.getElementById("count-want").textContent = countStatus("Want to Read");
  document.getElementById("count-reading").textContent = countStatus("Reading");
  document.getElementById("count-completed").textContent = countStatus("Completed");
}

const form = document.getElementById("book-form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault(); 

    const title = document.getElementById("title").value.trim();
    const author = document.getElementById("author").value.trim();
    const status = document.getElementById("status").value;
    const message = document.getElementById("message");

    if (title === "" || author === "") {
      message.textContent = "Enter both a title and an author.";
      return;
    }

    books.push({ title: title, author: author, status: status });
    saveBooks();
    form.reset();
    message.textContent = `"${title}" was added to My Books.`;
  });
}

const list = document.getElementById("book-list");
const search = document.getElementById("search");
const filter = document.getElementById("filter");

const colors = { "Want to Read": "want", "Reading": "reading", "Completed": "completed" };

function makeElement(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function showBooks() {
  list.innerHTML = "";
  const word = search.value.trim().toLowerCase();
  let shown = 0;

  books.forEach((book, index) => {
    const matchTitle = book.title.toLowerCase().includes(word);
    const matchStatus = filter.value === "All" || book.status === filter.value;

    if (matchTitle && matchStatus) {
      const item = document.createElement("li");
      item.className = "book " + colors[book.status];

      const badge = makeElement("span", book.status);
      badge.className = "badge";

      const button = makeElement("button", "Delete");
      button.className = "delete";
      button.addEventListener("click", () => {
        if (confirm(`Delete "${book.title}"?`)) {
          books.splice(index, 1);
          saveBooks();
          showBooks();
        }
      });

      item.appendChild(makeElement("h2", book.title));
      item.appendChild(makeElement("p", book.author));
      item.appendChild(badge);
      item.appendChild(button);
      list.appendChild(item);
      shown++;
    }
  });

  document.getElementById("empty").textContent =
    shown === 0 ? "No books found. Change the search or add a new book." : "";
}

if (list) {
  search.addEventListener("input", showBooks);
  filter.addEventListener("change", showBooks);
  showBooks();
}
