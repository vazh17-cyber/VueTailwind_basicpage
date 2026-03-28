import { createRouter, createWebHistory, type RouteLocationNormalized, type RouteRecordRaw } from 'vue-router'
const CityView = () => import("../views/CityView.vue")
const HomeView = () => import("../views/HomeView.vue")

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    name: "Home",
    component: HomeView,
    meta: {
      title: "Home",
    },
  },
  {
    path: "/weather/:state/:city",
    name: "cityView",
    component: CityView,
    meta: {
      title: "Weather",
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
});

function resolveTitle(to: RouteLocationNormalized): string {
  const city = typeof to.params.city === "string" ? to.params.city : null;
  const state = typeof to.params.state === "string" ? to.params.state : null;

  if (city && state) return `${city}, ${state}`;
  return (to.meta.title as string) ?? "App";
}

router.beforeEach((to) => {
  document.title = `${resolveTitle(to)} | The Local Weather`;
  return true
});

export default router;