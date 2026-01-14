import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { email, Field, form, required, schema } from '@angular/forms/signals';

@Component({
  selector: 'app-signal-forms',
  imports: [Field,JsonPipe],
  templateUrl: './signal-forms.html',
  styleUrl: './signal-forms.css',
})
export class SignalForms {
empModel = signal(
  {name: '', email: ''}
)
//empForm= form(this.empModel);

empForm= form(this.empModel,
  (schema) => {
   required(schema.name,{message: 'Name is required'}),
   required(schema.email,{message: 'Email is required'}),
   email(schema.email,{message: 'Email is not valid'})
  }
);
}
