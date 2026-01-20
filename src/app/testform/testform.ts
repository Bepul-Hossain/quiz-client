import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, } from '@angular/forms';

@Component({
  selector: 'app-testform',
  imports: [ReactiveFormsModule],
  templateUrl: './testform.html',
  styleUrl: './testform.scss',
})
export class Testform {
  profileForm = new FormGroup({
    name: new FormControl(),
    email: new FormControl(),
    password: new FormControl()
  })

  submitData(){
    console.log("===>>>");
    
    // console.log(this.profileForm.value);
    
  }
  setValue(){
    this.profileForm.setValue({
      name: 'bepul',
      email: 'bepul@ghmail.com',
      password: 'sldkfj'
    })
  }
}
