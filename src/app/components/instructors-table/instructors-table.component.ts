import { Component } from '@angular/core';
import {Instructor} from './model/instructor';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-instructors-table',
  imports: [CommonModule],
  templateUrl: './instructors-table.component.html',
  styleUrl: './instructors-table.component.scss'
})
export class InstructorsTableComponent {
  instructors: Instructor[] = [

  ]


}
