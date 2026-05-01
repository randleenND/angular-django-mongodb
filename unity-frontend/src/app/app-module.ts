import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing.module';

// Components
import { AppComponent } from './app.component';
import { CenterListComponent } from './components/center-list/center-list.component';
import { AddCenterComponent } from './components/add-center/add-center.component';
import { AidPortalComponent } from './components/aid-portal/aid-portal.component';
import { HomeComponent } from './components/home/home.component';
import { EditCenterComponent } from './components/edit-center.component';
import { MyRequestsComponent } from './components/my-requests.component';
import { LoginComponent } from './components/login.component';
import { EditRequestComponent } from './components/edit-request.component';
import { CenterDetailComponent } from './components/center-detail.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    CenterListComponent,
    CenterDetailComponent,
    AddCenterComponent,    // This component will now recognize [formGroup]
    EditCenterComponent,
    AidPortalComponent,
    MyRequestsComponent,
    LoginComponent,
  ],
  imports: [
    BrowserModule,
    CommonModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,   // CRITICAL: This enables [formGroup] for declared components
    AppRoutingModule,
    EditRequestComponent,  // Correct: Standalone components are imported, not declared
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule { }