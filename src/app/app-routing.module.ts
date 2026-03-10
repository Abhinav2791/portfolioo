import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './navigating_components/welcome/welcome.component';
import { AboutComponent } from './navigating_components/about/about.component';
import { AchievementsComponent } from './navigating_components/achievements/achievements.component';
import { ProjectsComponent } from './navigating_components/projects/projects.component';

const routes: Routes = [
  {
    path:'',component:WelcomeComponent
  },
  {
    path:'about',component:AboutComponent
  },
  {
    path:'achievements',component:AchievementsComponent
  },
  {
    path:'projects',component:ProjectsComponent
  },
  {
    path:'**',component:WelcomeComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
