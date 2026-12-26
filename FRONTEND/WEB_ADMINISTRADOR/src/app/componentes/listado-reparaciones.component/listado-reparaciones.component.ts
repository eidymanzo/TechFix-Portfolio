import { Component, OnInit } from '@angular/core';
import { ReparacionesService } from '../../servicios/reparaciones.service';
import { IReparacion } from '../../modelos/ireparacion';
import { AsyncPipe, CommonModule} from '@angular/common';
import { Observable } from 'rxjs';
import { HttpResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';

// Importamos:
// - ReparacionService, es el servicio para consumir la API REST
// - CommonModule para usar la directiva @for
// - AsyncPipe para la vista
// - Observable, para recibir los datos del servicio de manera asíncrona
// - El tipo de datos IReparacion
// - La interfaz OnInit para implementarla

@Component({
  selector: 'listado-reparaciones',
  standalone: true, 
  imports: [CommonModule, AsyncPipe, RouterLink],
  templateUrl: './listado-reparaciones.component.html',
  styleUrl: './listado-reparaciones.component.css',
})
export class ListadoReparacionesComponent implements OnInit
{
  // Constructor
  // -----------
  constructor(private ps: ReparacionesService)
  {
    
  }
  
  // Campos
  // ------
  obs$!: Observable<HttpResponse<IReparacion[]>>;
  lsReparaciones: Array<IReparacion> = [];


  // Métodos
  // -------
  ngOnInit(): void 
  {
    this.cargar();
  }

  cargar(){
    this.obs$ = this.ps.listarBBDD();

    this.obs$.subscribe({
      next: (p_respuesta: HttpResponse<IReparacion[]>)=>{
        if(p_respuesta.status == 200){
          this.lsReparaciones = p_respuesta.body!; // Con ! afirmamos que no es nulo
        }
      },
      error: (p_respuesta: HttpResponse<IReparacion[]>)=> {
         alert("Contacte con el administrador. No ha sido posible leer los registros.");
      },
      complete: ()=>{
        console.log("Petición finalizada");
      } 
    });
  }

}