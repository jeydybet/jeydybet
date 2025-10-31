import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true, // 👈 importante
  imports: [CommonModule, RouterModule], // 👈 esto habilita routerLink y *ngFor, etc.
  templateUrl: './header.html',
  styleUrls: ['./header.css'] // 👈 plural: styleUrls
})
export class Header {}
