import { Book } from "./Book.js";
import { LibraryItem } from "./LibraryItem.js";
import { Member } from "./Member.js";

export class Library {
  private books: Book[] = [];
  private members: Member[] = [];
  private items: LibraryItem[] = [];

  public addBook(book: Book): void {
    this.books.push(book);
    this.items.push(book);
  }

  public addItem(item: LibraryItem): void {
    this.items.push(item);
    if (item instanceof Book) {
      this.books.push(item);
    }
  }

  public addMember(member: Member): void {
    this.members.push(member);
  }

  public borrowBook(memberId: number, bookId: number): void {
    const member = this.findMember(memberId);
    const book = this.findBook(bookId);

    if (member.borrowedCount >= Member.MAX_BOOKS) {
      throw new Error(`${member.name} cannot borrow more than ${Member.MAX_BOOKS} books`);
    }

    book.markBorrowed();
    member.addBorrowedBook(book);
    console.log(`${member.name} borrowed "${book.title}"`);
  }

  public returnBook(memberId: number, bookId: number): void {
    const member = this.findMember(memberId);
    const book = this.findBook(bookId);

    member.removeBorrowedBook(bookId);
    book.markReturned();
    console.log(`${member.name} returned "${book.title}"`);
  }

  public listAvailable(): Book[] {
    return this.books.filter((book) => book.isAvailable);
  }

  public listAllItems(): readonly LibraryItem[] {
    return this.items;
  }

  private findMember(memberId: number): Member {
    const member = this.members.find((m) => m.memberId === memberId);
    if (!member) {
      throw new Error(`Member #${memberId} not found.`);
    }
    return member;
  }

  private findBook(bookId: number): Book {
    const book = this.books.find((b) => b.id === bookId);
    if (!book) {
      throw new Error(`Book #${bookId} not found.`);
    }
    return book;
  }
}