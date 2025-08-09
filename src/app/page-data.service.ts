// page-data.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PageDataService {
  private _pageData = new BehaviorSubject<any>(this.loadFromStorage());

  pageData$ = this._pageData.asObservable();
  private storageKey = 'pages';

  setPageData(data: any) {
    this._pageData.next(data);
    localStorage.setItem('savedPage', JSON.stringify(data));
  }

  getPageData() {
    return JSON.parse(this._pageData.value);
  }

  private loadFromStorage() {
    const saved = localStorage.getItem('savedPage');
    return saved ? JSON.parse(saved) : {};
  }
  getAllPages(): any[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }
  getPageById(id: string): any {
    return this.getAllPages().find(p => p.id === id);
  }

  savePage(page: any) {
    const pages = this.getAllPages();
    const index = pages.findIndex(p => p.id === page.id);
    if (index > -1) {
      pages[index] = page; // update existing
    } else {
      pages.push(page); // add new
    }
    localStorage.setItem(this.storageKey, JSON.stringify(pages));
  
  }

  deletePage(id: string) {
    const pages = this.getAllPages().filter(p => p.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(pages));
  }
}
