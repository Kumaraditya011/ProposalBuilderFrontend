import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthComponent } from './features/auth/auth.component';
import { DashboardComponent } from './features/dashboard/dashboard/dashboard.component';
import { BuilderComponent } from './features/builder/builder.component';
import { PagePreviewComponent } from './features/builder/page-preview/page-preview.component';
import { EditBuilderComponent } from './features/edit-builder/edit-builder.component';

export const routes: Routes = [
  // {
  //   path: '',
  //   component: AuthComponent,
  //   children: [
  //     {
  //       path: '',
  //       redirectTo: 'login',
  //       pathMatch: 'full'
  //     },
  //     {
  //       path: 'login',
  //       loadComponent: () =>
  //         import('./features/auth/login/login.component').then((m) => m.LoginComponent),
  //     },
  //   ],
  // },

  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: '',
    component: DashboardComponent 
  },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'builder', component: BuilderComponent },
  { path: 'preview', component: PagePreviewComponent },
  { path: 'preview/:id', component: PagePreviewComponent },
  { path:  'edit',   component: EditBuilderComponent},
  { path: 'edit/:id', component: EditBuilderComponent },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
