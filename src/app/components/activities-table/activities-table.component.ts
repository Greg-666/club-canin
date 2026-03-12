import { Component } from '@angular/core';
import {Activity} from './model/activity';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-activities-table',
  imports: [
    NgForOf
  ],
  templateUrl: './activities-table.component.html',
  styleUrl: './activities-table.component.scss'
})
export class ActivitiesTableComponent {
  activities: Activity[] = [
    { name:"hoopers",description:"",horaire:"",videoUrl:"assets/videos/Hoopers.mp4"},
    { name:"obeissance",description:"",horaire:"",videoUrl:"assets/videos/obeissance.mp4"},
    { name:"dog parcours",description:"",horaire:"",videoUrl:"assets/videos/parkour.mp4"},
    { name:"treibball",description:"",horaire:"",videoUrl:"assets/videos/treiball.mp4"},
    { name:"récréation",description:"",horaire:"",videoUrl:"assets/videos/recreation.mp4"},
  ]
}
