import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { PageDataService } from '../../../page-data.service';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit{
  // username$: Observable<string | null>;
  pages: any[] = [];
  constructor( private router: Router,
    private pageService: PageDataService,
  ) {
    // this.username$ = this.store.select(selectUsername);
  }

  // logout() {
  //   this.store.dispatch(logout());
  //   this.router.navigate(['/login']);
  // }
  ngOnInit() {
    this.pages = this.pageService.getAllPages();
  }

  editPage(id: string) {
    this.router.navigate(['/edit', id]);
  }

  previewPage(id: string) {
    this.router.navigate(['/preview', id]);
  }

  deletePage(id: string) {
    this.pageService.deletePage(id);
    this.pages = this.pageService.getAllPages();
  }
  goToBuilder() {
    this.router.navigate(['/builder']);
  }
}
