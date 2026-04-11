import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <h1>DevOps Project 🚀</h1>
    <p>{{ message }}</p>
  `
})
export class AppComponent implements OnInit {

  message = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any>('/api/hello')
      .subscribe(res => {
        this.message = res.message;
      });
  }
}
