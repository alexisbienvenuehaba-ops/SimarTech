import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule,CommonModule,ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnInit {
   form!: FormGroup;
  title="setProjet"
  constructor(
     private fb: FormBuilder
  ) {}
   
  ngOnInit(): void {
    //initialiser le formulaire
    this.initForm()
  }
   initForm(){
    this.form = this.fb.group({
      Prenom : new FormControl("" , Validators.required),
      Nom: new FormControl("", Validators.required),
      Telephone: new FormControl("",Validators.required),
      Email: new FormControl("",Validators.required),
      description: new FormControl("",Validators.required)
    })
   }

   oneSubmit(){
    alert("Vous êtres enregister")
   }
}
