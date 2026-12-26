import { Routes } from '@angular/router';
import { ListadoReparacionesComponent } from './componentes/listado-reparaciones.component/listado-reparaciones.component';
import { DetalleReparacionComponent } from './componentes/detalle-reparacion.component/detalle-reparacion.component';
import { EditarReparacionComponent } from './componentes/editar-reparacion.component/editar-reparacion.component';
import { EliminarReparacionComponent } from './componentes/eliminar-reparacion.component/eliminar-reparacion.component';
import { NuevoReparacionComponent } from './componentes/nuevo-reparaciones.component/nuevo-reparacion.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'reparaciones/listado',
    pathMatch: 'full'
  },
  {
    path: 'reparaciones/listado',
    component: ListadoReparacionesComponent
  },
  {
    path: 'reparaciones/detalle/:id',
    component: DetalleReparacionComponent
  },
  {
    path: 'reparaciones/editar/:id',
    component: EditarReparacionComponent
  },
  {
    path: 'reparaciones/eliminar/:id',
    component: EliminarReparacionComponent
  },
  {
    path: 'reparaciones/nuevo',
    component: NuevoReparacionComponent
  }
];