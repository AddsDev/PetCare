import { BehaviorSubject, Observable } from 'rxjs';

import { BrowserStorageService } from './browser-storage.service';

export abstract class BaseLocalStorageService<T extends { id: string }> {
  private readonly itemsSubject: BehaviorSubject<T[]>;
  readonly items$: Observable<T[]>;

  protected constructor(
    private readonly storage: BrowserStorageService,
    private readonly storageKey: string,
    private readonly seedData: T[]
  ) {
    const storedItems = this.storage.getItem<T[]>(this.storageKey);
    const initialItems = storedItems ?? this.seedData;

    if (!storedItems) {
      this.storage.setItem(this.storageKey, initialItems);
    }

    this.itemsSubject = new BehaviorSubject<T[]>(initialItems);
    this.items$ = this.itemsSubject.asObservable();
  }

  getAll(): T[] {
    return this.itemsSubject.value;
  }

  getById(id: string): T | undefined {
    return this.itemsSubject.value.find(item => item.id === id);
  }

  saveAll(items: T[]): void {
    this.itemsSubject.next(items);
    this.storage.setItem(this.storageKey, items);
  }

  add(item: T): void {
    this.saveAll([...this.itemsSubject.value, item]);
  }

  update(id: string, item: T): void {
    this.saveAll(
      this.itemsSubject.value.map(currentItem => currentItem.id === id ? item : currentItem)
    );
  }

  remove(id: string): void {
    this.saveAll(this.itemsSubject.value.filter(item => item.id !== id));
  }
}
