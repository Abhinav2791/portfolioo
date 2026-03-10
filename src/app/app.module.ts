import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ProjectsComponent } from './navigating_components/projects/projects.component';
import { WelcomeComponent } from './navigating_components/welcome/welcome.component';
import { AchievementsComponent } from './navigating_components/achievements/achievements.component';
import { AboutComponent } from './navigating_components/about/about.component';
import { NavbarComponent } from './common_components/navbar/navbar.component';
import { FooterComponent } from './common_components/footer/footer.component';

@NgModule({
  declarations: [
    AppComponent,
    ProjectsComponent,
    WelcomeComponent,
    AchievementsComponent,
    AboutComponent,
    NavbarComponent,
    FooterComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
