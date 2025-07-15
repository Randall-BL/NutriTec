import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {BienvenidaComponent} from "./Vistas/bienvenida/bienvenida.component";
import {RegistroCComponent} from "./Vistas/registro/registro-c/registro-c.component";
import {RegistroNComponent} from "./Vistas/registro/registro-n/registro-n.component";
import {InicioNComponent} from "./Vistas/inicio/inicio-n/inicio-n.component";
import {InicioCComponent} from "./Vistas/inicio/inicio-c/inicio-c.component";
import {InicioAComponent} from "./Vistas/inicio/inicio-a/inicio-a.component";
import {SidenavNComponent} from "./Vistas/sidenav/sidenav-n/sidenav-n.component";
import {SidenavCComponent} from "./Vistas/sidenav/sidenav-c/sidenav-c.component";
import {SidenavAComponent} from "./Vistas/sidenav/sidenav-a/sidenav-a.component";
import {GeneralNComponent} from "./Vistas/nutricionista/general-n/general-n.component";
import {GestionPlatillosComponent} from "./Vistas/nutricionista/gestion-platillos/gestion-platillos.component";
import {AsociarClienteComponent} from "./Vistas/nutricionista/asociar-cliente/asociar-cliente.component";
import {PlanesCComponent} from "./Vistas/cliente/planes-c/planes-c.component";
import {GeneralCComponent} from "./Vistas/cliente/general-c/general-c.component";
import {GeneralAComponent} from "./Vistas/administrador/general-a/general-a.component";
import {ReportesComponent} from "./Vistas/administrador/reportes/reportes.component";
import { HttpClientModule } from '@angular/common/http'; // Asegúrate de importar esto


export const routes: Routes = [
  { path: '', component: BienvenidaComponent},
  { path: 'inicio-N/tipo1', component: InicioNComponent, data: { tipoUsuario: '1'} },
  { path: 'inicio-C/tipo2', component: InicioCComponent, data: { tipoUsuario: '2'} },
  { path: 'inicio-A/tipo3', component: InicioAComponent, data: { tipoUsuario: '3'} },
  { path: 'registro-N/tipo1', component: RegistroNComponent, data: { tipoRUsuario: '1'} },
  { path: 'registro-C/tipo2', component: RegistroCComponent, data: { tipoRUsuario: '2'} },
  { path: '', redirectTo: 'bienvenida', pathMatch: 'full' },
  { path: 'sidenavN', component: SidenavNComponent,
    children: [
      { path: 'general-n', component: GeneralNComponent},
      { path: 'gestion-platillos', component: GestionPlatillosComponent},
      { path: 'asociar-cliente', component: AsociarClienteComponent},
    ]
  },
  { path: 'sidenavC', component: SidenavCComponent,
    children: [
      { path: 'planes-c', component: PlanesCComponent },
      { path: 'general-c', component: GeneralCComponent},
    ]
  },
  { path: 'sidenavA', component: SidenavAComponent,
    children: [
      { path: 'general-a', component: GeneralAComponent},
      { path: 'reportes', component: ReportesComponent},
    ]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes), HttpClientModule ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
