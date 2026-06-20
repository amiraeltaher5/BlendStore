import { Component, OnDestroy, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-clock',
  imports: [DatePipe],
  templateUrl: './clock.html',
  styleUrl: './clock.css',
})
export class Clock implements OnInit, OnDestroy {
  currentTime: Date = new Date();

  interval: any;

  //// بيتشغل مرة واحدة لما الصفحة تفتح

  ngOnInit(): void {
    this.interval = setInterval(() => {
      this.currentTime = new Date();
    }, 1000);
  }

  // // بيتشغل لما تمشي من الصفحة
  
  ngOnDestroy(): void {
    clearInterval(this.interval);
    console.log('Clock stopped');
  }
}