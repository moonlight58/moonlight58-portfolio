import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Projects from '../views/Projects.vue'
import EuphronInternship from '../views/EuphronInternship.vue'
import ANIInternship from '../views/ANIInternship.vue'
import Pluto from '../components/Plutoproject.vue'
import Sagittarius from '../components/Sagittariusproject.vue'
import SpotCLI from '../components/SpotCLIproject.vue'
import MdtDmr from '../views/MdtDmr.vue'
import TreeScene from '../views/TreeScene.vue'
import Notes from '../views/Notes.vue'
import NoteDetail from '../views/NoteDetail.vue'
import NotFound from '../views/NotFound.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: Home,
    },
    {
      path: '/projects',
      name: 'Projects',
      component: Projects,
    },
    {
      path: '/pluto',
      name: 'Pluto',
      component: Pluto,
    },
    {
      path: '/sagittarius',
      name: 'Sagittarius',
      component: Sagittarius,
    },
    {
      path: '/spotcli',
      name: 'SpotCLI',
      component: SpotCLI,
    },
    {
      path: '/mdt-dmr',
      name: 'MDT-DMR',
      component: MdtDmr,
    },
    {
      path: '/treescene',
      name: 'TreeScene',
      component: TreeScene,
    },
    {
      path: '/internship/euphron',
      name: 'Euphron Internship',
      component: EuphronInternship,
    },
    {
      path: '/internship/ani',
      name: 'ANI Internship',
      component: ANIInternship,
    },
    {
      path: '/notes',
      name: 'Notes',
      component: Notes,
    },
    {
      path: '/notes/:slug',
      name: 'NoteDetail',
      component: NoteDetail,
      props: true,
    },
    // Catch-all — doit rester en dernier
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: NotFound,
    },
  ],
  scrollBehavior(to) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }
    return { top: 0 }
  },
})

export default router
