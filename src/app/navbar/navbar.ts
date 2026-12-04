import { Component, inject } from '@angular/core';
import { ConferenceService } from '../services/conference.service';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private readonly conferenceService = inject(ConferenceService);

  conferences = this.conferenceService.upcomingConferences;
}