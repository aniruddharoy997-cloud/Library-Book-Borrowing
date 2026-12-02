let books = [];

function addBook() {
    let bookInput = document.getElementById("book");
    let book = bookInput.value.trim();

    if (book === "") {
        alert("Please enter a book title.");
        return;
    }

    if (books.length >= 3) {
        alert("You can borrow a maximum of 3 books.");
        return;
    }

    books.push(book);

    let list = document.getElementById("bookList");
    let item = document.createElement("li");

    item.textContent = book;
    list.appendChild(item);

    bookInput.value = "";

    alert("Book Added");
}

function confirmBorrow() {
    let name = document.getElementById("studentName").value.trim();

    if (name === "" || books.length === 0) {
        alert("Please enter your name and add at least one book.");
        return;
    }

    localStorage.setItem("studentName", name);
    localStorage.setItem("books", JSON.stringify(books));

    window.location.href = "receipt.html";
}