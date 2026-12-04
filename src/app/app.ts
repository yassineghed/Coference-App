import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ConferenceList } from './conference-list/conference-list';
import { Footer } from './footer/footer';
import { Friends } from './friends/friends';
import { Header } from './header/header';
import { Navbar } from './navbar/navbar';
import { Notifications } from './notifications/notifications';
import { Profil } from './profil/profil';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Header,
    Navbar,
    Profil,
    Friends,
    Notifications,
    ConferenceList,
    Footer,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
