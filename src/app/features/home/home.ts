import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { Navbar } from "../../core/components/navbar/navbar";
import { Carousel } from "../../shared/components/carousel/carousel";
import { PersonImage } from "../../shared/components/person-image/person-image";
import { Work } from '../../shared/models/work';
import { Technique } from '../../shared/models/technique';
import { Artist } from '../../shared/models/artist';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { Button } from "../../shared/components/button/button";

@Component({
  selector: 'app-home',
  imports: [Navbar, Carousel, PersonImage, CommonModule, Button],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  news!: Work[];
  graphics!: Observable<Work[]>;
  crafts!: Work[];
  learn!:Technique[];
  artists!:Observable<Artist[]>;

  @ViewChildren('list') scrollContainers!: QueryList<ElementRef>;

  ngAfterViewInit() {
    if (this.scrollContainers.length > 0) {
      this.configurarScroll();
    }

    this.scrollContainers.changes.subscribe(() => {
      this.configurarScroll();
    });
  }

  private configurarScroll() {
    this.scrollContainers.forEach((containerRef: ElementRef) => {
    const container = containerRef.nativeElement;

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    container.addEventListener('mousedown', (e: MouseEvent) => {
      isDown = true;
      container.style.cursor = 'grabbing';
      startX = e.pageX - container.offsetLeft;
      scrollLeft = container.scrollLeft;
      e.preventDefault();
    });

    container.addEventListener('mouseleave', () => {
      isDown = false;
      container.style.cursor = 'grab';
    });

    container.addEventListener('mouseup', () => {
      isDown = false;
      container.style.cursor = 'grab';
    });

    container.addEventListener('mousemove', (e: MouseEvent) => {
      if (!isDown) return;
      const x = e.pageX - container.offsetLeft;
      const walk = x - startX;
      container.scrollLeft = scrollLeft - walk;
    });
  });
  }
}
