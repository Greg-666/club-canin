import { Component } from '@angular/core';
import {FullCalendarModule} from '@fullcalendar/angular';
import { CalendarOptions } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';         // ✅ Import du plugin nécessaire

import listPlugin from '@fullcalendar/list';              // ✅ Vue liste
import interactionPlugin from '@fullcalendar/interaction';


@Component({
  selector: 'app-calendar',
  imports: [
    FullCalendarModule
  ],
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.scss'
})
export class CalendarComponent {
  calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin, interactionPlugin,listPlugin,interactionPlugin], // ✅ Enregistrement des plugins ici
    initialView: 'dayGridMonth',
    headerToolbar:{
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,tieGridWeek,listWeek'
    },
    dateClick: (info) => {
      alert('Date cliquée : ' + info.allDay);
    },
    events: [
      { title: '', date: "" },
      { title: 'Séance d\'éducation', date: '2025-05-15' }
    ]
  };
}
