import { NgClass } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-quiz',
  imports: [NgClass, ReactiveFormsModule],
  templateUrl: './quiz.html',
  styleUrl: './quiz.scss',
})
export class Quiz implements OnInit {
  options = signal<any>([])
  selected: string = "selected"
  isSelected: boolean = false
  selectedAnswers: string[] = [];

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
    ]);
  }

  quizForm = new FormGroup({
    questionNum: new FormControl(),
    optionChoose: new FormControl(),
  })


  submitQuiz() {
    console.log("===============");

    // console.log(this.quizForm.value);
  }

  //===================================================================
  profileForm = new FormGroup({
    name: new FormControl(),
    email: new FormControl(),
    password: new FormControl()
  })

  submitData() {
    console.log("===>>>");

    console.log(this.profileForm.value);

  }
  setValue() {
    this.profileForm.setValue({
      name: 'bepul',
      email: 'bepul@ghmail.com',
      password: 'sldkfj'
    })
  }
}
