import { Book } from "./Book.js";

export class Member {
  public static readonly MAX_BOOKS = 3;
  private borrowed: Book[] = [];

  constructor(
    public readonly memberId: number,
    public readonly name: string,
  ) {}

  public get borrowedCount(): number {
    return this.borrowed.length;
  }

  public getBorrowedBooks(): readonly Book[] {
    return this.borrowed;
  }

  public addBorrowedBook(book: Book): void {
    if (this.borrowed.length >= Member.MAX_BOOKS) {
      throw new Error(`${this.name} cannot borrow more than ${Member.MAX_BOOKS} books`);
    }
    this.borrowed.push(book);
  }

  public removeBorrowedBook(bookId: number): Book {
    const index = this.borrowed.findIndex((b) => b.id === bookId);
    if (index === -1) {
      throw new Error(`${this.name} has not borrowed book #${bookId}.`);
    }
    const [removed] = this.borrowed.splice(index, 1);
    return removed;
  }
}