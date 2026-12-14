import { LibraryItem } from "./LibraryItem.js";

export class Dvd implements LibraryItem {
  private static nextId = 1001;
  private _isBorrowed = false;
  public readonly id: number;

  constructor(
    public title: string,
    public readonly durationMinutes: number,
  ) {
    this.id = Dvd.nextId++;
    if (durationMinutes <= 0) {
      throw new Error("DVD duration must be positive.");
    }
  }

  public get isAvailable(): boolean {
    return !this._isBorrowed;
  }

  public markBorrowed(): void {
    if (this._isBorrowed) {
      throw new Error(`DVD "${this.title}" is already borrowed.`);
    }
    this._isBorrowed = true;
  }

  public markReturned(): void {
    if (!this._isBorrowed) {
      throw new Error(`DVD "${this.title}" is not currently borrowed.`);
    }
    this._isBorrowed = false;
  }

  public describe(): string {
    const status = this.isAvailable ? "available" : "borrowed";
    return `#${this.id} ${this.title} (${this.durationMinutes} min) ${status}`;
  }
}