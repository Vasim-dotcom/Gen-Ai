import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';
import { TrainingComponent } from './training/training.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { TechnologyDetailsComponent } from './technology-details/technology-details.component';

const routes: Routes = [
  { path: '', component: HomeComponent },                     // Home page
  { path: 'dashboard', component: DashboardComponent },        // Dashboard page
  { path: 'training', component: TrainingComponent },          // Training list page
  { path: 'training/technology/:id', component: TechnologyDetailsComponent }, // Technology details page

  { path: 'about', component: AboutComponent },                // About page
  { path: 'contact', component: ContactComponent },            // Contact page
  { path: 'login', component: LoginComponent },                // Login page
  { path: 'register', component: RegisterComponent },          // Register page

  { path: '**', redirectTo: '', pathMatch: 'full' }            // Wildcard → Home
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
