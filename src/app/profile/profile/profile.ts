import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { IUser } from '../models/iuser';
import { CreditCardPipe } from '../../core/pipes/credit-card-pipe';
import { UserService } from '../profile-service/user.service';

@Component({
  selector: 'app-profile',
  imports: [DatePipe, CreditCardPipe],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  currentDate = new Date();

  user: IUser;

  // Task 3: Constructor Injection
  constructor(private userService: UserService) {
    this.user = this.userService.getUser();
  }

  // Task 3: inject() function - الطريقة التانية
  // private userService = inject(UserService);
}