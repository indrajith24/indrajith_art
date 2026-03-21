import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, RouterModule],   
  templateUrl: './card.html',
  styleUrls: ['./card.css']
})
export class Card {

  @Input() item: any;

}