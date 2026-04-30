import { CommonModule, NgOptimizedImage } from '@angular/common';
import { Component, HostBinding, Input } from '@angular/core';

@Component({
  selector: 'app-person-image',
  imports: [CommonModule, NgOptimizedImage],
  templateUrl: './person-image.html',
  styleUrl: './person-image.scss',
})
export class PersonImage {

  @Input() person!:string;
  @Input() name!:string;
  @Input() gender: "F" | "M" = "M";
  
  private _bgImage: string = '';
  @Input() 
  set bgImage(value: string) {
    this._bgImage = value;
    this.updateHostStyle();
  }

  @HostBinding('style.background-image') hostBackground: string = '';

  private updateHostStyle() {
    if (this._bgImage) {
      this.hostBackground = `url('${this._bgImage}')`;
    }
  }
}