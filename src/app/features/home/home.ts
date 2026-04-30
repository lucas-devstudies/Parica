import { Component } from '@angular/core';
import { Navbar } from "../../core/components/navbar/navbar";
import { Carousel } from "../../shared/components/carousel/carousel";
import { Button } from "../../shared/components/button/button";

@Component({
  selector: 'app-home',
  imports: [Navbar, Carousel, Button],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  
}
