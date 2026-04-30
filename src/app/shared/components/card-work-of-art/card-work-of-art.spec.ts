import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardWorkOfArt } from './card-work-of-art';

describe('CardWorkOfArt', () => {
  let component: CardWorkOfArt;
  let fixture: ComponentFixture<CardWorkOfArt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardWorkOfArt],
    }).compileComponents();

    fixture = TestBed.createComponent(CardWorkOfArt);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
