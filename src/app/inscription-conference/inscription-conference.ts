import { Component, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ConferenceService } from '../services/conference.service';
import { BookingService } from '../services/booking.service';

@Component({
  selector: 'app-inscription-conference',
  imports: [],
  templateUrl: './inscription-conference.html',
  styleUrl: './inscription-conference.css',
})
export class InscriptionConference {
  readonly id = input<string>();
  readonly title = input<string>();
  readonly errorMessage = signal('');

  private readonly router = inject(Router);
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);

  confirm(): void {
    const conference = this.conferenceService.getById(Number(this.id()));

    if (!conference) {
      this.errorMessage.set('Cette conférence est introuvable.');
      return;
    }

    if (this.bookingService.book(conference)) {
      this.router.navigate(['/confirmation', conference.id, conference.title]);
      return;
    }

    this.errorMessage.set('Inscription impossible : la conférence est complète ou vous êtes déjà inscrit.');
  }
}
