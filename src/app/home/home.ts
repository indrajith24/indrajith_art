import { Component } from '@angular/core';
import { Accordion } from "../accordion/accordion";
import { Carousel } from "../carousel/carousel";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [Accordion, Carousel,RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
