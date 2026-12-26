import { Component, OnInit } from '@angular/core';
import { IReparacion } from '../../modelos/ireparacion';
import { Observable } from 'rxjs';
import { ReparacionesService } from '../../servicios/reparaciones.service';
import { Form, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpResponse } from '@angular/common/http';
// import { AsyncPipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

interface IFormulario{
  idReparacion: FormControl<IReparacion["idReparacion"]>;
  servicio: FormControl<IReparacion["servicio"]>;
  precio: FormControl<IReparacion["precio"]>;
  horas: FormControl<IReparacion["horas"]>;
}

@Component({
  selector: 'editar-reparacion',
  standalone: true,
  // imports: [AsyncPipe, ReactiveFormsModule],
  imports: [ReactiveFormsModule],
  templateUrl: './editar-reparacion.component.html',
  styleUrl: './editar-reparacion.component.css',
})

export class EditarReparacionComponent implements OnInit{
  constructor(fb: FormBuilder, private ps: ReparacionesService, private ar:ActivatedRoute, private r: Router)
  {
    this.miFormulario = fb.group({
      idReparacion: ['', [Validators.required]],
      servicio: ['', [Validators.required]],
      precio: ['', [Validators.required, Validators.pattern(this.regPrecio)]],
      horas: ['', [Validators.required, Validators.pattern(this.regHoras)]]
    });
  }

  obs_EDITAR$!: Observable<HttpResponse<void>>;
  obs_LEER$!: Observable<HttpResponse<IReparacion>>;

  idReparacion: number = 0; // ***** modificar el id para cargar otro registro
  miFormulario: FormGroup;

  regPrecio = "^[0-9]{1,6}[\\.]{1}[0-9]{2}$";
  regHoras = "^[0-9]{1,4}$";

  ngOnInit(): void {
    // obtemos el idReparacion del path
    this.ar.paramMap.subscribe(p_valor=>{
      this.idReparacion = Number( p_valor.get('id') );
      this.cargar(this.idReparacion);
    });
  }  

  get fc(): IFormulario
  {
    return this.miFormulario.controls as unknown as IFormulario;
  }  

  cargar(p_idReparacion: number)
  {
      this.obs_LEER$ = this.ps.leerBBDD(p_idReparacion);
      this.obs_LEER$.subscribe({
        next: (p_respuesta: HttpResponse<IReparacion>)=>{
          if(p_respuesta.status == 200){
            console.log(p_respuesta.body);
            
            // Con ! afirmamos que no es nulo
            // patchValue asigna valores a los campos del formulario con los campos del mismo nombre de p_respuesta.body
            this.miFormulario.patchValue(p_respuesta.body!);
          }
        },
        error: (p_respuesta: HttpResponse<IReparacion>)=>{
          if(p_respuesta.status == 404){
            alert("El registro no existe en la base de datos.");
          }
          else{
            alert("Contacte con el administrador. No ha sido posible leer el registro.");
          }
        },
        complete: ()=>{
          console.log("Petición finalizada.")
        }
      });
  }

  f_guardar(){
    console.log("Formulario enviado");
    
    this.obs_EDITAR$ = this.ps.editarBBDD(this.fc.idReparacion.value, this.miFormulario.value);
    this.obs_EDITAR$.subscribe(
      {
        next: (p_respuesta: HttpResponse<void>)=>{
          if(p_respuesta.status == 200){
            alert("Modificado!!");

            // Redirigimos al listado
            // ----------------------
            this.r.navigate(["/reparaciones/listado"]);              
          }
        },
        error: (p_respuesta: HttpResponse<void>)=>{
          if(p_respuesta.status == 404 ){
            alert("No se ha modificado. El registro no existe en la base de datos.");
          }
          else
          {
            alert("No se ha modificado. Contacte con el administrador.");
          }
        },
        complete: ()=>{
          console.log("Petición finalizada.")
        }
    });    
  }

  f_cancelar(){
    // Redirigir al listado
    this.r.navigate(["/reparaciones/listado"]);
  }

}
