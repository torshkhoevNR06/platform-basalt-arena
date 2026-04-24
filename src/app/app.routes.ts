import { Routes } from '@angular/router';
import { Authorization } from '../pages/authorization/authorization';
import { Profile } from '../pages/profile/profile';
import { HallOfFame } from '../pages/hall-of-fame/hall-of-fame';
import { ActiveSprint } from '../pages/active-sprint/active-sprint';

export const routes: Routes = [
  { path: '', component: Authorization },
  { path: '/profile', component: Authorization },
  { path: '/hall-of-fame', component: Authorization },
  { path: '/active-sprint', component: Authorization },
  { path: '**', component: Authorization }
];
