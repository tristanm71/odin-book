const myLibrary = [];

function Book(id, title, author, pages, read, show=true){
    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.show = show;
    this.info = function (){
        let readString = "";
        if (this.read === true){
            readString = "have read";
        }
        else {
            readString = "not read yet";
        }
        return `${this.title} by ${this.author}, ${this.pages}, ${readString}`;
    }
}

Book.prototype.toggleStatus = function(){
    this.read = !this.read;
}

function addBookToLibrary(title, author, pages, read) {
    const table = document.querySelector("tbody");
    newBook = new Book(book_count, title, author, pages, read);
    book_count++;
    myLibrary.push(newBook);
}

const form = document.querySelector("form");
if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const title = form.title.value;
        const author = form.author.value;
        const pages = form.pages.value;
        const read = form.read.value;
        addBookToLibrary(title, author, pages, read);
        displayBooks();
        form.hidden = !form.hidden;
    })
    
}

function displayBooks(){
    const rows = document.querySelectorAll(".book");
    for (const row of rows){
        row.remove();
    }
    
    const table = document.querySelector("tbody");
    for (const book of myLibrary){
        if (book.show === true){
            let row = document.createElement("tr");
            let col = document.createElement("td");
            let del = document.createElement("button");
            let toggle = document.createElement("button");
            let status = document.createElement("td");
            row.classList.add(`${book.id}`);
            del.classList.add(`${book.id}`);
            del.innerText = "Remove";
            toggle.innerText = "Change Status";
            status.innerText = book.read ? "Yes" : "No";

            del.addEventListener("click", () => {
                let classes = del.classList;
                let row_id;
                for (const className of classes){
                    row_id = className;
                }
                myLibrary[row_id].show = false;
                console.log(row_id);
                console.log(myLibrary);
                displayBooks();
            });

            toggle.addEventListener("click", () => {
                book.toggleStatus();
                displayBooks();
            });

            col.innerText = book.title;
            col.classList.add("book-col");
            row.classList.add("book");
            row.appendChild(col);
            row.appendChild(status);
            row.appendChild(del);
            row.appendChild(toggle);
            table.appendChild(row);
        }
    }   
}

const newButton = document.querySelector(".new");
newButton.addEventListener("click", () =>{
    console.log("clicked");
    form.hidden = !form.hidden;
});

let book_count = 0;
addBookToLibrary("book1", 'tr', 12, true);
addBookToLibrary("book2", 'tr', 2322, false);
addBookToLibrary("book2232", 'dsnf', 1232, true);
// console.log(myLibrary[0]);
displayBooks();
