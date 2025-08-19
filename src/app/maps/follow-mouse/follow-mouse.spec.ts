import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FollowMouse } from './follow-mouse';

describe('FollowMouse', () => {
  let component: FollowMouse;
  let fixture: ComponentFixture<FollowMouse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FollowMouse]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FollowMouse);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
