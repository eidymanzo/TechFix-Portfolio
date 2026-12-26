import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
/*
import { ListadoReparacionesComponent } from './componentes/listado-reparaciones.component/listado-reparaciones.component';
import { DetalleReparacionComponent } from './componentes/detalle-reparacion.component/detalle-reparacion.component';
import { NuevoReparacionComponent } from './componentes/nuevo-reparaciones.component/nuevo-reparacion.component';
import { EditarReparacionComponent } from './componentes/editar-reparacion.component/editar-reparacion.component';
import { EliminarReparacionComponent } from './componentes/eliminar-reparacion.component/eliminar-reparacion.component';
*/

@Component({
  selector: 'app-root',
  // imports: [RouterOutlet, NuevoReparacionComponent, ListadoReparacionesComponent, DetalleReparacionComponent, EditarReparacionComponent, EliminarReparacionComponent],
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('EJ_PROFE_CRUD');

  constructor(){
  }
}
