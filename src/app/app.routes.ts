import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Profil } from './profil/profil';
import { ConferenceList } from './conference-list/conference-list';
import { Friends } from './friends/friends';
import { Notifications } from './notifications/notifications';
import { InscriptionConference } from './inscription-conference/inscription-conference';
import { NotFound } from './not-found/not-found';
import { Confirmation } from './confirmation/confirmation';

export const routes: Routes = [
  { path: '', redirectTo: 'accueil', pathMatch: 'full' },
  { path: 'accueil', component: Home },
  { path: 'profil', component: Profil },
  { path: 'amis', component: Friends },
  { path: 'notifications', component: Notifications },
  {
    path: 'conferences',
    component: ConferenceList,
    children: [{ path: 'inscription/:id/:title', component: InscriptionConference }],
  },
  { path: 'inscription/:id/:title', component: InscriptionConference },
  { path: 'confirmation/:id/:title', component: Confirmation },
  { path: '**', component: NotFound },
];
