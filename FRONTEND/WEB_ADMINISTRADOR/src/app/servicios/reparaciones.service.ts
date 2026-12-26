import { Injectable } from '@angular/core';
import { IReparacion } from '../modelos/ireparacion';
import { Observable } from 'rxjs';
import { HttpClient, HttpResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})

export class ReparacionesService 
{
  constructor(private http: HttpClient){
  }

  listarBBDD(): Observable<HttpResponse<IReparacion[]>>
  {
    let url = "http://localhost:80/reparaciones/listar";
    return this.http.get<IReparacion[]>(url, {observe: 'response'});
  }   

  leerBBDD(p_idReparacion: number): Observable<HttpResponse<IReparacion>>
  {
    let url = "http://localhost:80/reparaciones/leer/" + p_idReparacion;
    return this.http.get<IReparacion>(url, {observe: 'response'});
  }  

  nuevoBBDD(p_reparacion: IReparacion): Observable<HttpResponse<void>>
  {
    let url = "http://localhost:80/reparaciones/nuevo"
    // observe puede valer body, response o events. En response tenemos status, headers y body
    return this.http.post<void>(url, p_reparacion, {observe: 'response'});
  }  

  editarBBDD(p_idReparacion: number, p_reparacion: IReparacion): Observable<HttpResponse<void>>
  {
    let url = "http://localhost:80/reparaciones/editar/" + p_idReparacion;
    return this.http.put<void>(url, p_reparacion, {observe: 'response'});
  }

  eliminarBBDD(p_idReparacion: number): Observable<HttpResponse<void>>
  {
    let url = "http://localhost:80/reparaciones/eliminar/" + p_idReparacion;
    return this.http.delete<void>(url, {observe: 'response'});
  }   

}