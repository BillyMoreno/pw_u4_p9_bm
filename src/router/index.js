import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import EstudiantesView from "../views/EstudiantesView.vue";
import LoginComponent from "../components/LoginComponent.vue";
import ConsultarIDComponent from "../components/ConsultarIDComponent.vue";
import CrearEstudianteComponent from "../components/CrearEstudianteComponent.vue";
import ActualizarEstudianteComponent from "../components/ActualizarEstudianteComponent.vue";
import ActualizarParcialComponent from "../components/ActualizarParcialComponent.vue";
import EliminarEstudianteComponent from "../components/EliminarEstudianteComponent.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  {
    path: "/login",
    name: "login",
    component: LoginComponent,
  },
  {
    path: "/estudiantes",
    name: "estudiantes",
    component: EstudiantesView,
    children: [
      {
        path: "consultar-por-id",
        name: "consultar-por-id",
        component: ConsultarIDComponent,
      },
      {
        path: "crear",
        name: "crear-estudiante",
        component: CrearEstudianteComponent,
      },
      {
        path: "actualizar",
        name: "actualizar-estudiante",
        component: ActualizarEstudianteComponent,
      },
      {
        path: "actualizar-parcial",
        name: "actualizar-parcial",
        component: ActualizarParcialComponent,
      },
      {
        path: "eliminar",
        name: "eliminar-estudiante",
        component: EliminarEstudianteComponent,
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/"
  }
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

// SIN middleware de autenticación - Modo desarrollo
router.beforeEach((to, from, next) => {
  console.log("Navegando a:", to.path);
  
  // Redirigir automáticamente a estudiantes si va a login
  if (to.path === '/login') {
    // Opcional: puedes decidir si mostrar login o redirigir
    next();
  } else {
    next();
  }
});

export default router;