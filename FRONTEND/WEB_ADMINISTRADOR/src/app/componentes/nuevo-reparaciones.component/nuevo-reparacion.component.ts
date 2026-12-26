import { Component, OnInit } from '@angular/core';
import { IReparacion } from '../../modelos/ireparacion';
import { Observable } from 'rxjs';
import { ReparacionesService } from '../../servicios/reparaciones.service';
import { Form, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpResponse } from '@angular/common/http';
import { Router } from '@angular/router';

// Importamos:
// - ReparacionesService, es el servicio para consumir la API REST
// - Observable, para recibir los datos del servicio de manera asíncrona
// - El tipo de datos IReparacion
// - La interfaz OnInit para implementar
// - ReactiveFormsModule

interface IFormulario{
  idReparacion: FormControl<IReparacion["idReparacion"]>;
  servicio: FormControl<IReparacion["servicio"]>;
  precio: FormControl<IReparacion["precio"]>;
  horas: FormControl<IReparacion["horas"]>;
}

// Importamos: 
// - ReactiveFormsModule
@Component({
  selector: 'nuevo-reparacion',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './nuevo-reparacion.component.html',
  styleUrl: './nuevo-reparacion.component.css',
})


export class NuevoReparacionComponent 
{
  // Constructor
  // ----------
  constructor(fb: FormBuilder, private ps: ReparacionesService, private r: Router)
  {
    this.miFormulario = fb.group({
      idReparacion: ['', [Validators.required]],
      servicio: ['', [Validators.required]],
      precio: ['', [Validators.required, Validators.pattern(this.regPrecio)]],
      horas: ['', [Validators.required, Validators.pattern(this.regHoras)]]
    });
  }

  // Campos
  // ------
  miFormulario: FormGroup;

  regPrecio = "^[0-9]{1,6}[\\.]{1}[0-9]{2}$";
  regHoras = "^[0-9]{1,4}$";

  obs$!: Observable<HttpResponse<void>>;
  

  // Métodos
  // -------
  get fc(): IFormulario
  {
    return this.miFormulario.controls as unknown as IFormulario;
  }

  f_guardar(){
    console.log("Formulario enviado");
    
    this.obs$ = this.ps.nuevoBBDD(this.miFormulario.value);
    this.obs$.subscribe(
      {
        next: (p_respuesta: HttpResponse<void>)=>{
          if(p_respuesta.status == 201){
            alert("¡Guardado!!");

            // Redirigimos al listado
            // ----------------------
            this.r.navigate(["/reparaciones/listado"]);
          }
        },
        error: (p_respuesta: HttpResponse<void>)=>{
          if(p_respuesta.status == 409 ){
            alert("No se ha guardado. El registro ya existe en la base de datos.");
          }
          else
          {
            alert("No se ha guardado. Contacte con el administrador.");
          }
        },
        complete: ()=>{
          console.log("Petición finalizada.")
        }
    });
  }

  f_volver(){
    // Redirigir al listado  
    this.r.navigate(["/reparaciones/listado"]);
  }

}