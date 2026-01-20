import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Testform } from './testform';

describe('Testform', () => {
  let component: Testform;
  let fixture: ComponentFixture<Testform>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Testform]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Testform);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
