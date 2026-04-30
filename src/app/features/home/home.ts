import { Component } from '@angular/core';
import { Navbar } from "../../core/components/navbar/navbar";
import { Carousel } from "../../shared/components/carousel/carousel";
import { PersonImage } from "../../shared/components/person-image/person-image";

@Component({
  selector: 'app-home',
  imports: [Navbar, Carousel, PersonImage],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  
}
