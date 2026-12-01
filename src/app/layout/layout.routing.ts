import { environment } from 'src/environments/environment';
import { NgModule } from "@angular/core";

import { RouterModule, Routes } from '@angular/router';
import { ProfileComponent } from "../pages/profile/profile.component";
import { ManageTournamentComponent } from "../pages/tournament/manage-tournament/manage-tournament.component";
import { ParticipantsComponent } from "../pages/tournament/participants/participants.component";
import { TournamentComponent } from "../pages/tournament/tournament.component";
import { TournamentsRulesComponent } from "../pages/tournament/tournaments-rules/tournaments-rules.component";
import { LayoutComponent } from "./layout.component";
import { SliderManagerComponent } from './../pages/slider-manager/slider-manager.component';


const routes: Routes = [
  {
    component: LayoutComponent, path: "", children: [
      { redirectTo: "/tournament", path: "", pathMatch: 'full' },
      { component: TournamentComponent, path: "tournament" },
      { component: SliderManagerComponent, path: "slide" },
      { component: ProfileComponent, path: "profile" },
      { component: ParticipantsComponent, path: "tournament/:id/edit/associate" },
      { component: ManageTournamentComponent, path: "tournament/:id/edit" },
      { component: TournamentsRulesComponent, path: "tournament/:id/edit/rule" },
    ]
  },

];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: environment.useMocks })],
  exports: [RouterModule]
})
export class LayoutRoutingModule { }
