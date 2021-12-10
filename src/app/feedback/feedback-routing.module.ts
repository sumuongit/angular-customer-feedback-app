import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FeedbackEvaluationComponent } from './feedback-evaluation/feedback-evaluation.component';
import { FeedbackExpiredComponent } from './feedback-expired/feedback-expired.component';
import { FeedbackAlreadyfilledComponent } from './feedback-alreadyfilled/feedback-alreadyfilled.component';
import { FeedbackThankyouComponent } from './feedback-thankyou/feedback-thankyou.component';

const routes: Routes = [
  { path: ':id', component: FeedbackEvaluationComponent },
  { path: ':id/expired', component: FeedbackExpiredComponent },
  { path: ':id/alreadyfilled', component: FeedbackAlreadyfilledComponent },
  { path: ':id/thankyou', component: FeedbackThankyouComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FeedbackRoutingModule { }
