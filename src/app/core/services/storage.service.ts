import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
    providedIn: 'root'
})
export class StorageService {
    private readonly platformId = inject(PLATFORM_ID);
    private readonly STORAGE_KEY_PREFIX = 'mountme_';

    /**
     * Saves data to local storage
     * @param key Unique key for the resource
     * @param data Data to save
     */
    setItem<T>(key: string, data: T): void {
        if (this.isBrowser()) {
            try {
                const serialized = JSON.stringify(data);
                localStorage.setItem(`${this.STORAGE_KEY_PREFIX}${key}`, serialized);
            } catch (error) {
                console.error('Error saving to localStorage', error);
            }
        }
    }

    /**
     * Retrieves data from local storage
     * @param key Unique key for the resource
     * @returns Parsed data or null
     */
    getItem<T>(key: string): T | null {
        if (this.isBrowser()) {
            try {
                const data = localStorage.getItem(`${this.STORAGE_KEY_PREFIX}${key}`);
                return data ? JSON.parse(data) : null;
            } catch (error) {
                console.error('Error reading from localStorage', error);
                return null;
            }
        }
        return null;
    }

    /**
     * Removes item from local storage
     * @param key Unique key
     */
    removeItem(key: string): void {
        if (this.isBrowser()) {
            localStorage.removeItem(`${this.STORAGE_KEY_PREFIX}${key}`);
        }
    }

    /**
     * Clears all app data from local storage
     */
    clear(): void {
        if (this.isBrowser()) {
            // Only clear keys starting with our prefix to avoid wiping other app data if shared host
            Object.keys(localStorage)
                .filter(k => k.startsWith(this.STORAGE_KEY_PREFIX))
                .forEach(k => localStorage.removeItem(k));
        }
    }

    private isBrowser(): boolean {
        return isPlatformBrowser(this.platformId);
    }
}
