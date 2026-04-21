import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { FilmsComponent } from './components/films/films.component';
import { PopularComponent } from './components/popular/popular.component';
import { LoginComponent } from './components/login/login.component';
import { UpComingComponent } from './components/up-coming/up-coming.component';
import { TopRatedComponent } from './components/top-rated/top-rated.component';
import { NowPlayingComponent } from './components/now-playing/now-playing.component';
import { DetailsComponent } from './components/details/details.component';

const routes: Routes = [
  { path: '', component:HomeComponent},
  { path: 'films', component:FilmsComponent},
  { path: 'login', component:LoginComponent},
  { path: 'popular', component:PopularComponent},
  { path: 'upComing', component:UpComingComponent},
  { path: 'topRated', component:TopRatedComponent},
  { path: 'nowPlaying', component:NowPlayingComponent},
  { path: 'details/:id', component: DetailsComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
