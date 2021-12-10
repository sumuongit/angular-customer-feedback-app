import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { FeedbackRoutingModule } from './feedback-routing.module';
import { FeedbackEvaluationComponent } from './feedback-evaluation/feedback-evaluation.component';
import { FeedbackExpiredComponent } from './feedback-expired/feedback-expired.component';
import { FeedbackAlreadyfilledComponent } from './feedback-alreadyfilled/feedback-alreadyfilled.component';
import { FeedbackThankyouComponent } from './feedback-thankyou/feedback-thankyou.component';

import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  declarations: [
    FeedbackEvaluationComponent, 
    FeedbackExpiredComponent, 
    FeedbackAlreadyfilledComponent, 
    FeedbackThankyouComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    FeedbackRoutingModule,   

    MatCardModule,  
    MatDividerModule,
    MatFormFieldModule, 
    MatInputModule,
    
    NgbModule
  ]  
})
export class FeedbackModule { }
