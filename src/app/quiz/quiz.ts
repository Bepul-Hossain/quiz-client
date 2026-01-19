import { Component, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-quiz',
  imports: [],
  templateUrl: './quiz.html',
  styleUrl: './quiz.scss',
})
export class Quiz implements OnInit {
  options = signal<any>([])
  ngOnInit(): void {
    this.options.set([
      {
        question: 'Which of the following is Node.js primarily used for?',
        a: 'Creating desktop GUI applications',
        b: 'Running JavaScript on the server',
        c: 'Designing HTML web pages',
        d: 'Compiling Java code',
        ans: 'b'
      },
      {
        question: 'Which built-in module is used to create a web server in Node.js?',
        a: 'fs',
        b: 'path',
        c: 'http',
        d: 'events',
        ans: 'c'
      },
      {
        question: 'What does npm stand for in Node.js?',
        a: 'Node Project Manager',
        b: 'New Package Module',
        c: 'Node Package Manager',
        d: 'Network Package Manager',
        ans: 'c'
      }
    ]
    )
  }
}
