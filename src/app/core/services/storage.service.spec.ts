import { TestBed } from '@angular/core/testing';
import { StorageService } from './storage.service';
import { PLATFORM_ID } from '@angular/core';

describe('StorageService', () => {
  let service: StorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        StorageService,
        { provide: PLATFORM_ID, useValue: 'browser' }
      ]
    });
    service = TestBed.inject(StorageService);
    
    // Clear localStorage before each test
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should save and retrieve data', () => {
    const key = 'test';
    const data = { foo: 'bar' };
    
    service.setItem(key, data);
    const retrieved = service.getItem(key);
    
    expect(retrieved).toEqual(data);
  });

  it('should return null for non-existent key', () => {
    const retrieved = service.getItem('nonexistent');
    expect(retrieved).toBeNull();
  });

  it('should remove data', () => {
    const key = 'test';
    const data = { foo: 'bar' };
    
    service.setItem(key, data);
    service.removeItem(key);
    const retrieved = service.getItem(key);
    
    expect(retrieved).toBeNull();
  });
});
