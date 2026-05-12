import { Store } from './store';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
  title = 'angular-test-application';
  constructor(private store:Store){

  }
  ngOnInit(): void {
    this.store.init();
  }
}
