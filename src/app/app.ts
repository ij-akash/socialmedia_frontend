import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { User, UserService } from './user/user.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  users: User[] = [];
   
  constructor(private userService: UserService){}

  ngOnInit(): void {
    this.userService.getAllUser().subscribe(data => {
      this.users = data;
    })
  }

}
