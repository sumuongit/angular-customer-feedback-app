import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FeedbackExpiredComponent } from './feedback-expired.component';

describe('FeedbackExpiredComponent', () => {
  let component: FeedbackExpiredComponent;
  let fixture: ComponentFixture<FeedbackExpiredComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FeedbackExpiredComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FeedbackExpiredComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
