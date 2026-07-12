import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TemplateForm } from "./componentes/template-form/template-form";
import { ReactiveForm } from './componentes/reactive-form/reactive-form';
import { JsonPipe } from '@angular/common';
import { Signal } from './componentes/signal/signal';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TemplateForm, ReactiveForm, JsonPipe, Signal],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('formulario');
}
