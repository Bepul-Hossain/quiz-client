import { NgClass } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals'

interface QuizData {
  email: string;
  password: string;
}

@Component({
  selector: 'app-quiz',
  imports: [NgClass, FormField],
  templateUrl: './quiz.html',
  styleUrl: './quiz.scss',
})
export class Quiz implements OnInit {
  options = signal<any>([])
  selected: string = "selected"
  isSelected: boolean = false
  selectedAnswers: string[] = [];

  quizModel = signal<QuizData[]>([])
  quizForm = form(this.quizModel);
  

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
