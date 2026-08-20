import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-dashboard-page',
  template: `
    <section aria-labelledby="dashboard-title">
      <p class="eyebrow">Arquitectura TPI · Nx</p>
      <h1 id="dashboard-title">Shell de integración</h1>
      <p class="lead">
        Nx administra el workspace, sus tareas y el grafo de dependencias. Los dominios siguen viviendo
        en repositorios separados y llegan como paquetes publicados.
      </p>

      <div class="cards">
        <article>
          <h2>Usuarios</h2>
          <p>Workspace Nx independiente, publicado como librería Angular.</p>
        </article>
        <article>
          <h2>Productos</h2>
          <p>Otro equipo y otro repositorio, sin importar código de Usuarios.</p>
        </article>
        <article>
          <h2>Grafo Nx</h2>
          <p>Permite ejecutar sólo los proyectos afectados y cachear tareas.</p>
        </article>
      </div>
    </section>
  `,
  styles: `
    .eyebrow { color: #4338ca; font-size: .8rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
    h1 { margin-block: .25rem; }
    .lead { line-height: 1.6; max-inline-size: 70ch; }
    .cards { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr)); margin-block-start: 2rem; }
    article { background: white; border: 1px solid #d9e2ec; border-radius: .6rem; padding: 1rem; }
    h2 { margin-block-start: 0; }
  `,
})
export class DashboardPage {}
