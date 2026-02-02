import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-table',
  imports: [CommonModule],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class Table {
   
products = 
   [ {name:'jewell',books:'socialogy',author:'john'},
    {name:'owen',books:'hmt',author:'james'},
    {name:'brock',books:'fluidmechanics',author:'mike'},
    {name:'lesnar',books:'thermal',author:'david'},
    {name:'mvp',books:'cse',author:'robert'},
    {name:'mark',books:'gate',author:'peter'}
   ]

}