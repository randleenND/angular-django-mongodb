import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Component Imports
import { LoginComponent } from './components/login.component';
import { HomeComponent } from './components/home/home.component';
import { CenterListComponent } from './components/center-list/center-list.component';
import { AddCenterComponent } from './components/add-center/add-center.component';
import { AidPortalComponent } from './components/aid-portal/aid-portal.component';
import { EditCenterComponent } from './components/edit-center.component';
import { MyRequestsComponent } from './components/my-requests.component';

import { CenterDetailComponent } from './components/center-detail.component';
import { EditRequestComponent } from './components/edit-request.component';
const routes: Routes = [
  // 1. Initial Entry: Redirects users to Login immediately
  { path: '', component: LoginComponent },

  // 2. Main Dashboard/Landing after authentication
  { path: 'home', component: HomeComponent },

  // 3. Functional Relief Management Routes
  { path: 'centers', component: CenterListComponent },
  { path: 'add-center', component: AddCenterComponent },
  { path: 'aid-portal', component: AidPortalComponent },
  { path: 'center-detail/:id', component: CenterDetailComponent },
  { path: 'edit-request/:id', component: EditRequestComponent },
  // 4. Parameterized Route for Editing
  // Ensure your EditCenterComponent uses ActivatedRoute to get this 'id'
  { path: 'edit-center/:id', component: EditCenterComponent },

  { path: 'my-requests', component: MyRequestsComponent },

  // 5. Wildcard Route: Catches any undefined URLs and sends user back to Login
  { path: '**', redirectTo: '' }
];

@NgModule({
  // useHash: true can be helpful if you face 404 issues on manual refresh with Django
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }