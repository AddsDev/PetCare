import { Injectable } from '@angular/core';

import { StoragePort } from '../storage/storage.port';

@Injectable({
  providedIn: 'root'
})
export class BrowserStorageService implements StoragePort {
  getItem<T>(key: string): T | null {
    const rawValue = localStorage.getItem(key);
    return rawValue ? JSON.parse(rawValue) as T : null;
  }

  setItem<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  removeItem(key: string): void {
    localStorage.removeItem(key);
  }
}
