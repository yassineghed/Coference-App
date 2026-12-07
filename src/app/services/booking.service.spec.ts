import { TestBed } from '@angular/core/testing';

import { BookingService } from './booking.service';
import { ConferenceService } from './conference.service';

describe('BookingService', () => {
  let bookingService: BookingService;
  let conferenceService: ConferenceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    bookingService = TestBed.inject(BookingService);
    conferenceService = TestBed.inject(ConferenceService);
  });

  it('should be created', () => {
    expect(bookingService).toBeTruthy();
  });

  it('book() should add one participant and count the booking', () => {
    const conf = conferenceService.getById(1)!;
    bookingService.book(conf);
    expect(bookingService.bookedCount()).toBe(1);
    expect(conferenceService.getById(1)!.nbParticipants).toBe(conf.nbParticipants + 1);
  });

  it('book() should do nothing when the conference is full', () => {
    const fullConf = conferenceService.getById(3)!; // Web Conference : 50 / 50
    expect(bookingService.book(fullConf)).toBe(false);
    expect(bookingService.bookedCount()).toBe(0);
  });

  it('book() should not count the same conference twice', () => {
    const conference = conferenceService.getById(1)!;
    expect(bookingService.book(conference)).toBe(true);
    expect(bookingService.book(conference)).toBe(false);
    expect(bookingService.bookedCount()).toBe(1);
    expect(conferenceService.getById(1)!.nbParticipants).toBe(conference.nbParticipants + 1);
  });
});
