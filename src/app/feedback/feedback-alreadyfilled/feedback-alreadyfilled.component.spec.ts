import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FeedbackAlreadyfilledComponent } from './feedback-alreadyfilled.component';

describe('FeedbackAlreadyfilledComponent', () => {
  let component: FeedbackAlreadyfilledComponent;
  let fixture: ComponentFixture<FeedbackAlreadyfilledComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FeedbackAlreadyfilledComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FeedbackAlreadyfilledComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
