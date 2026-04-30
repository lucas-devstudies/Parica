import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardArtist } from './card-artist';

describe('CardArtist', () => {
  let component: CardArtist;
  let fixture: ComponentFixture<CardArtist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardArtist],
    }).compileComponents();

    fixture = TestBed.createComponent(CardArtist);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
