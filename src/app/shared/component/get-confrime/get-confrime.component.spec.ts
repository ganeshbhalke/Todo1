import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetConfrimeComponent } from './get-confrime.component';

describe('GetConfrimeComponent', () => {
  let component: GetConfrimeComponent;
  let fixture: ComponentFixture<GetConfrimeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GetConfrimeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetConfrimeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
