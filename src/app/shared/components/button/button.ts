import { NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [NgClass],
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {
  
  @Input()
  variant:'primary' | 'primary-outline' | 'second' | 'second-outline' | 'third' |'third-outline' = 'primary';

  @Input()
  text!:string;
}