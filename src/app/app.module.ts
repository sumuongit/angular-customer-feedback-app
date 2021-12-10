import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';

import { FeedbackModule } from './feedback/feedback.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';

import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FeedbackModule,
    BrowserAnimationsModule,   

    MatCardModule,  
    MatDividerModule,
    MatFormFieldModule, 
    MatInputModule,
   
    ToastrModule.forRoot({
      progressBar: false
    })    
  ],   
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
