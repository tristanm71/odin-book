function Book(title, author, pages, read){
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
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

const book1 = new Book("fortnite", "tristan", 294, true);
console.log(book1.info());