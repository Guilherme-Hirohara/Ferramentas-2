import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, NonNullableFormBuilder, ReactiveFormsModule, UntypedFormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css',
})
export class ReactiveForm {
  // private formBuilder = inject(FormBuilder); //Assim, conseguimos acessar seus atributos
  //UntypedFormBuilder -> não conseguimos acessar o seu atributo, pois é sem tipo
  //NonNullableFormBuilder -> isso não permite null nos valores dos atributos
  private formBuilder = inject(NonNullableFormBuilder);  //quando resetar a página os valores dos atributos voltam ao valor inicial
  protected form = this.formBuilder.group({
    //Atributos deste grupo 
    nome:['', [Validators.required, Validators.minLength(5)]], //<nome do atributo>: [<o seu valor>, <validação>] -> as validações vai ser feita por aqui e não no html
    email:['', Validators.required], 

  }); 
  
  protected executar(){
    // console.log(this.form);
    console.log(this.form.invalid);  
    if(this.form.invalid){
      console.log("Formulario invalido")
    }else{
      console.log("Formulário válido"); 
    }
    // this.form.controls //Como definimos como FormBuilder não tipado, então não conseguimos acessar os seus atributos
    console.log(this.form.controls.nome.value); 
    console.log(this.form.controls.email); 
    console.log(this.form.controls.nome); 
    
    this.form.reset(); 
    
    //Deve alterar todos os valores do atributo
    this.form.setValue({
      nome:"Ana",
      email:"dsakd"
    })

    //Pode alterar parcialmente os valores do atributo
    this.form.patchValue({
      nome:"Ana"
    })
  }

}
