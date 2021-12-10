import { Component, OnInit } from '@angular/core';

import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { FeedbackService } from '../services/feedback.service';

@Component({
  selector: 'app-feedback-evaluation',
  templateUrl: './feedback-evaluation.component.html',
  styleUrls: ['./feedback-evaluation.component.css']
})
export class FeedbackEvaluationComponent implements OnInit {

  currentRate_Pristatymas = 0;

  comment = "";
  linkId = "";

  feedbackDishList: any = [];
  feedbackData: any;
  feedbackStatus: string;

  constructor(
    private feedbackService: FeedbackService, 
    private route: ActivatedRoute, 
    private toastr: ToastrService, 
    private router: Router) { }

    ngOnInit(): void {
      this.linkId = this.route.snapshot.params['id'];
      this.feedbackService.getFeedbackFormStatus(this.linkId).toPromise().then(res => {
        this.feedbackStatus = res;        
        if(this.feedbackStatus == "FILLED"){
          const url = this.linkId + '/alreadyfilled';         
          this.router.navigateByUrl(url);
        }  
        else if (this.feedbackStatus == "EXPIRED"){
          const url = this.linkId + '/expired';
          this.router.navigateByUrl(url);
        }
        else if (this.feedbackStatus == "LINKNOTEXIST"){          
          window.location.href = 'https://www.7pack.lt';
        }
      })
        .then(res => {        
          if (this.feedbackStatus == "REGULAR") {          
            this.feedbackService.getFeedbackFormDishes(this.linkId).toPromise().then(res => {
              this.feedbackDishList = res;  
            })
          }
        })
    }
  
    submitFeedback(): void {     
      if (this.feedbackDishList.length == 5) {       
        this.feedbackData = {
          "Delivery": this.currentRate_Pristatymas,
          "Comment": this.comment,
          "Recipe": [
            { "Recipe_ID": this.feedbackDishList[0].Patiekalas, "Evaluation": this.feedbackDishList[0].Evaluation },
            { "Recipe_ID": this.feedbackDishList[1].Patiekalas, "Evaluation": this.feedbackDishList[1].Evaluation },
            { "Recipe_ID": this.feedbackDishList[2].Patiekalas, "Evaluation": this.feedbackDishList[2].Evaluation },
            { "Recipe_ID": this.feedbackDishList[3].Patiekalas, "Evaluation": this.feedbackDishList[3].Evaluation },
            { "Recipe_ID": this.feedbackDishList[4].Patiekalas, "Evaluation": this.feedbackDishList[4].Evaluation }
          ]
        }
      }
      else if (this.feedbackDishList.length == 4) {        
        this.feedbackData = {
          "Delivery": this.currentRate_Pristatymas,
          "Comment": this.comment,
          "Recipe": [
            { "Recipe_ID": this.feedbackDishList[0].Patiekalas, "Evaluation": this.feedbackDishList[0].Evaluation },
            { "Recipe_ID": this.feedbackDishList[1].Patiekalas, "Evaluation": this.feedbackDishList[1].Evaluation },
            { "Recipe_ID": this.feedbackDishList[2].Patiekalas, "Evaluation": this.feedbackDishList[2].Evaluation },
            { "Recipe_ID": this.feedbackDishList[3].Patiekalas, "Evaluation": this.feedbackDishList[3].Evaluation },
          ]
        }
      }
      else if (this.feedbackDishList.length == 3) {
        this.feedbackData = {
          "Delivery": this.currentRate_Pristatymas,
          "Comment": this.comment,
          "Recipe": [
            { "Recipe_ID": this.feedbackDishList[0].Patiekalas, "Evaluation": this.feedbackDishList[0].Evaluation },
            { "Recipe_ID": this.feedbackDishList[1].Patiekalas, "Evaluation": this.feedbackDishList[1].Evaluation },
            { "Recipe_ID": this.feedbackDishList[2].Patiekalas, "Evaluation": this.feedbackDishList[2].Evaluation },
          ]
        }
      }
      else if (this.feedbackDishList.length == 2) {
        this.feedbackData = {
          "Delivery": this.currentRate_Pristatymas,
          "Comment": this.comment,
          "Recipe": [
            { "Recipe_ID": this.feedbackDishList[0].Patiekalas, "Evaluation": this.feedbackDishList[0].Evaluation },
            { "Recipe_ID": this.feedbackDishList[1].Patiekalas, "Evaluation": this.feedbackDishList[1].Evaluation },
          ]
        }
      }
      else if (this.feedbackDishList.length == 1) {
        this.feedbackData = {
          "Delivery": this.currentRate_Pristatymas,
          "Comment": this.comment,
          "Recipe": [
            { "Recipe_ID": this.feedbackDishList[0].Patiekalas, "Evaluation": this.feedbackDishList[0].Evaluation },
          ]
        }
      }
      this.feedbackService.putFeedbackResponses(this.feedbackData, this.linkId).subscribe(res => {
        this.toastr.success('Jūsų vertinimas gautas. Ačiū!', '');
        const url = this.linkId + '/thankyou';       
        this.router.navigateByUrl(url);
      })
    }
}
