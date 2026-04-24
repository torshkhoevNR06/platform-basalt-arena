import { Component, signal } from '@angular/core';
import { Authorization } from '../pages/authorization/authorization';
import { Profile } from '../pages/profile/profile';
import { HallOfFame } from '../pages/hall-of-fame/hall-of-fame';
import { ActiveSprint } from '../pages/active-sprint/active-sprint';

@Component({
  selector: 'app-root',
  imports: [Authorization, Profile, HallOfFame, ActiveSprint],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

}