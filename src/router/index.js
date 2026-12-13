import { createRouter, createWebHistory } from 'vue-router'
import HumisHomepage from "@/views/HumisHomepage.vue"
import AboutUs from "@/views/AboutUs.vue"
import FacultyAndStaff from "@/views/FacultyAndStaff.vue"
import GraduateStudents from "@/views/GraduateStudents.vue"
import ContactUs from "@/views/ContactUs.vue"
import Undergrad from '@/views/undergrad/Undergrad.vue'
import Overview from '@/views/undergrad/Overview.vue'
import Advising from '@/views/undergrad/Advising.vue'
import Requirements from '@/views/undergrad/Requirements.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", name: "home", component: HumisHomepage, meta: { pageClass: "home index" } },
    { path: "/about", name: "about", component: AboutUs, meta: { pageClass: "inner about" } },
    { path: "/faculty-and-staff", name: "faculty", component: FacultyAndStaff, meta: { pageClass: "inner faculty" } },
    { path: "/graduate", name: "graduate", component: GraduateStudents, meta: { pageClass: "inner graduate" } },
    { path: "/contact-us", name: "contact", component: ContactUs, meta: { pageClass: "inner contact" } },
    {
      path: '/undergrad',
      name: 'undergrad',
      component: Undergrad,
      redirect: { name: 'undergrad-overview' },
      meta: { pageClass: 'inner undergraduate' },
      children: [
        { path: 'overview', name: 'undergrad-overview', component: Overview },
        { path: 'advising', name: 'undergrad-advising', component: Advising },
        { path: 'requirements', name: 'undergrad-requirements', component: Requirements }
      ]
    }
  ]
})

export default router
