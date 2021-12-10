import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {  

  constructor(private http: HttpClient) { }

  getFeedbackFormStatus(link: any): Observable<any> {      
    return this.http.get(environment.apiUrl + '/Products/Feedback/Status/' + link);
  } 

  getFeedbackFormDishes(link: any): Observable<any> {      
    return this.http.get(environment.apiUrl + '/Products/Feedback/Dishes/' + link);
  } 

  putFeedbackResponses(data: any, link: any): Observable<any> {  
    return this.http.put(environment.apiUrl + '/Products/Feedback/Responses/' + link, data);
  }   
}
