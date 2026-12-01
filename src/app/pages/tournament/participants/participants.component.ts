import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoggerService } from 'src/app/_services/logger.service';
import { TournamentService } from 'src/app/_services/tournament.service';
import { DialogService } from 'src/app/_services/dialog.service';

@Component({
  selector: 'app-participants',
  templateUrl: './participants.component.html',
  styleUrls: ['./participants.component.scss']
})

export class ParticipantsComponent implements OnInit {
  displayedColumns: string[] = ['position', 'username', 'mobile', 'name', 'email', 'status', 'action'];

  constructor(private tournamentsSrv: TournamentService, private logger: LoggerService, public dialogSrv: DialogService, private route: ActivatedRoute) {
    const routeId = this.route.snapshot.paramMap.get('id');
    const current = this.tournamentsSrv.tournaments;
    if (routeId && !(current && current.tournamentParticipants)) {
      // deep link: the tournament was not loaded by a previous screen
      this.tournamentsSrv.getTournament(routeId);
    }
  }

  /** Always read from the service so rows appear once the tournament finishes loading. */
  get dataSource(): any {
    const t = this.tournamentsSrv.tournaments;
    return t && t.tournamentParticipants ? t.tournamentParticipants : [];
  }

  ngOnInit(): void {
  }

}
const test = [
  { name: 'test', email: 'test@test.com', status: 'status', },
  { name: 'test', email: 'test@test.com', status: 'status', },
  { name: 'test', email: 'test@test.com', status: 'status', },
  { name: 'test', email: 'test@test.com', status: 'status', },
  { name: 'test', email: 'test@test.com', status: 'status', },
  { name: 'test', email: 'test@test.com', status: 'status', },
  { name: 'test', email: 'test@test.com', status: 'status', },
  { name: 'test', email: 'test@test.com', status: 'status', },
  { name: 'test', email: 'test@test.com', status: 'status', },
  { name: 'test', email: 'test@test.com', status: 'status', },
  { name: 'test', email: 'test@test.com', status: 'status', },
  { name: 'test', email: 'test@test.com', status: 'status', },
  { name: 'test', email: 'test@test.com', status: 'status', },
]
