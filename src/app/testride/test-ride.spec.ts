import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestRide } from './test-ride';

describe('TestRide', () => {
  let component: TestRide;
  let fixture: ComponentFixture<TestRide>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestRide]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TestRide);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
