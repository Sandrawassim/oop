import { Entity } from "../Entity.js";

export class Repository<T extends Entity> {
  private items: T[] = [];

  public add(item: T): void {
    this.items.push(item);
  }

  public remove(id: number): boolean {
    const initialLength = this.items.length;
    this.items = this.items.filter((item) => item.id !== id);
    return this.items.length < initialLength;
  }

  public getAll(): T[] {
    return [...this.items];
  }

  public filter(predicate: (item: T) => boolean): T[] {
    return this.items.filter(predicate);
  }

  public find(id: number): T | undefined;
  public find(predicate: (item: T) => boolean): T | undefined;
  public find(idOrPredicate: number | ((item: T) => boolean)): T | undefined {
    if (typeof idOrPredicate === "function") {
      return this.items.find(idOrPredicate);
    }
    return this.items.find((item) => item.id === idOrPredicate);
  }
}