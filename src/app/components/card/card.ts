import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  

    users = [
  { name: 'Abi', books: 'social' ,author:'john'},
  { name: 'Ravi', books: 'hmt',author:'james' },
  { name: 'Kiran', books: 'Dynamics',author:'smith' },
  { name: 'Arun', books: 'Backend',author:'david' },
  { name: 'Vijay', books: 'polity',author:'miller' },
  { name: 'Suresh', books: 'issue',author:'brown' },
  { name: 'Manoj', books: 'economics',author:'wilson' },
  { name: 'Prakash', books: 'statics',author:'allen' },
  { name: 'Dinesh', books: 'mkt',author:'robert' },
  { name: 'Saravanan', books: 'dmo',author:'jackson' }

 
  
];
}