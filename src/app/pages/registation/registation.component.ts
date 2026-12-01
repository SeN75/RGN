import { environment } from 'src/environments/environment';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { CountriesService } from 'src/app/_services/countries.service';
import { LanguageService } from 'src/app/_services/language.service';
import { RegistraionService } from 'src/app/_services/registraion.service';
import { citites } from 'src/app/_common/cities';
@Component({
  selector: 'app-registation',
  templateUrl: './registation.component.html',
  styleUrls: ['./registation.component.scss']
})
export class RegistationComponent implements OnInit {

  loginForm: FormGroup | any;
  userInfoForm: FormGroup | any;
  playerInfoForm: FormGroup | any;
  isNewUser: boolean = true;
  citites = citites;
  demoHint = environment.demoHint;
  constructor(
    private formBuilder: FormBuilder,
    public registraionSrv: RegistraionService,
    public couterySrv: CountriesService,
    public lang: LanguageService) { }

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      email: [environment.loginDefaults.email],
      password: [environment.loginDefaults.password]
    });
    this.userInfoForm = this.formBuilder.group({
      fullname: [''],
      email: [''],
      password: [''],
      re_password: [''],
      mobile: [''],
      birthday: [''],
      gender: ['']
    })
    this.playerInfoForm = this.formBuilder.group({
      username: [''],
      countryId: [''],
      cityId: [''],
      userId: ['']
    })
  }
  login() {
    if (this.loginForm.invalid) {

    } else {
      this.registraionSrv.login(this.loginForm.value)
    }
  }
  userInfo() {

    const user = delete this.userInfoForm.value.re_password;
    console.log(user);
    if (this.isNewUser) {
      this.registraionSrv.register(this.userInfoForm.value);
    } else {
      this.registraionSrv.register(this.userInfoForm.value);
    }
  }
  playerInfo() {
    this.playerInfoForm.get("userId").setValue(this.registraionSrv.userData.id);
    if (this.isNewUser) {
      this.registraionSrv.postPlayer(this.playerInfoForm.value);
    } else {
      this.registraionSrv.postPlayer(this.playerInfoForm.value);
    }
  }
}
