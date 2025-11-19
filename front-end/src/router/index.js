import { createRouter, createWebHistory } from "vue-router";
import Home from '../views/opened/landing/Home.vue';
import Login from '../views/opened/auth/login.vue';
import ContactUs from '../views/opened/landing/contactUs.vue';
import Services from '../views/opened/landing/services.vue';
import About from '../views/opened/landing/about.vue';
import ResetPassword from '../views/opened/auth/ResetPassword.vue';
import ForgotPasssword from '../views/opened/auth/forgotPassword.vue';
import Registration from '../views/opened/auth/login.vue'; // note: same file as login
import Reset from '../views/opened/auth/reset.vue';
import AccessDenied from "../views/opened/auth/accessDenied.vue";
import first_dash from '../views/closed/first_dash.vue';
import dashboard from '../views/closed/dashboard.vue';

import Permissions from '../views/closed/permissions/view.vue';
import Roles from '../views/closed/groups/view.vue';
import Notifications from '../views/closed/notifications/view.vue';
import notificationDetail from '../views/closed/notifications/notificationDeatil.vue';
import Commissions from '../views/closed/commissions/view.vue';
import Messages from '../views/closed/Messages/message.vue';
import Inbox from '../views/closed/inbox/view.vue';
const routes = [
  // Public routes
  { path: "/", name: "home", component: Home, meta: { requiresGuest: true } },
  { path: "/login", name: "login", component: Login, meta: { requiresGuest: true } },
  { path: "/register", name: "register", component: Registration, meta: { requiresGuest: true } },
  { path: "/contact-us", name: "contact-us", component: ContactUs, meta: { requiresGuest: true } },
  { path: "/about", name: "about", component: About, meta: { requiresGuest: true } },
  { path: "/services", name: "services", component: Services, meta: { requiresGuest: true } },
  { path: "/forgot-password", name: "ForgotPassword", component: ForgotPasssword, props: true },
  { path: "/:lang/reset-password", name: "ResetPassword", component: ResetPassword, props: true },
  { path: "/reset/:token", name: "reset", component: Reset, meta: { requiresGuest: true } },

  // Dashboard (protected area)
  {
    path: "/dashboard",
    name: "dashboard",
    component: dashboard,
    meta: { requiresGuest: true },
    children: [
      {
        path: "testimonials",
        name: "Testimonial-view",
        component: () => import('../views/closed/Testimonials/TestimonialView.vue'),
      },
      {
        path: "testimonials/add",
        name: "Testimonial-add",
        component: () => import('../views/closed/Testimonials/AddTestimonial.vue'),
      },
      {
        path: "testimonials/edit/:id",
        name: "Testimonial-edit",
        component: () => import('../views/closed/Testimonials/EditTestimonial.vue'),
        props: true,
      },
      {
        path: "testimonials/detail/:id",
        name: "Testimonial-detail",
        component: () => import('../views/closed/Testimonials/TestimonialDetail.vue'),
        props: true,
      },

      {
        path: "teams",
        name: "Team-view",
        component: () => import('../views/closed/Teams/TeamView.vue'),
      },
      {
        path: "teams/add",
        name: "Team-add",
        component: () => import('../views/closed/Teams/AddTeam.vue'),
      },
      {
        path: "teams/edit/:id",
        name: "Team-edit",
        component: () => import('../views/closed/Teams/EditTeam.vue'),
        props: true,
      },
      {
        path: "teams/detail/:id",
        name: "Team-detail",
        component: () => import('../views/closed/Teams/TeamDetail.vue'),
        props: true,
      },

      {
        path: "subscribers",
        name: "Subscriber-view",
        component: () => import('../views/closed/Subscribers/SubscriberView.vue'),
      },
      {
        path: "subscribers/add",
        name: "Subscriber-add",
        component: () => import('../views/closed/Subscribers/AddSubscriber.vue'),
      },
      {
        path: "subscribers/edit/:id",
        name: "Subscriber-edit",
        component: () => import('../views/closed/Subscribers/EditSubscriber.vue'),
        props: true,
      },
      {
        path: "subscribers/detail/:id",
        name: "Subscriber-detail",
        component: () => import('../views/closed/Subscribers/SubscriberDetail.vue'),
        props: true,
      },

      {
        path: "awards",
        name: "Award-view",
        component: () => import('../views/closed/Awards/AwardView.vue'),
      },
      {
        path: "awards/add",
        name: "Award-add",
        component: () => import('../views/closed/Awards/AddAward.vue'),
      },
      {
        path: "awards/edit/:id",
        name: "Award-edit",
        component: () => import('../views/closed/Awards/EditAward.vue'),
        props: true,
      },
      {
        path: "awards/detail/:id",
        name: "Award-detail",
        component: () => import('../views/closed/Awards/AwardDetail.vue'),
        props: true,
      },

      {
        path: "contacts",
        name: "Contact-view",
        component: () => import('../views/closed/Contacts/ContactView.vue'),
      },
      {
        path: "contacts/add",
        name: "Contact-add",
        component: () => import('../views/closed/Contacts/AddContact.vue'),
      },
      {
        path: "contacts/edit/:id",
        name: "Contact-edit",
        component: () => import('../views/closed/Contacts/EditContact.vue'),
        props: true,
      },
      {
        path: "contacts/detail/:id",
        name: "Contact-detail",
        component: () => import('../views/closed/Contacts/ContactDetail.vue'),
        props: true,
      },

      {
        path: "services",
        name: "Service-view",
        component: () => import('../views/closed/Services/ServiceView.vue'),
      },
      {
        path: "services/add",
        name: "Service-add",
        component: () => import('../views/closed/Services/AddService.vue'),
      },
      {
        path: "services/edit/:id",
        name: "Service-edit",
        component: () => import('../views/closed/Services/EditService.vue'),
        props: true,
      },
      {
        path: "services/detail/:id",
        name: "Service-detail",
        component: () => import('../views/closed/Services/ServiceDetail.vue'),
        props: true,
      },

      {
        path: "partners",
        name: "Partner-view",
        component: () => import('../views/closed/Partners/PartnerView.vue'),
      },
      {
        path: "partners/add",
        name: "Partner-add",
        component: () => import('../views/closed/Partners/AddPartner.vue'),
      },
      {
        path: "partners/edit/:id",
        name: "Partner-edit",
        component: () => import('../views/closed/Partners/EditPartner.vue'),
        props: true,
      },
      {
        path: "partners/detail/:id",
        name: "Partner-detail",
        component: () => import('../views/closed/Partners/PartnerDetail.vue'),
        props: true,
      },

      {
        path: "news",
        name: "News-view",
        component: () => import('../views/closed/News/NewsView.vue'),
      },
      {
        path: "news/add",
        name: "News-add",
        component: () => import('../views/closed/News/AddNews.vue'),
      },
      {
        path: "news/edit/:id",
        name: "News-edit",
        component: () => import('../views/closed/News/EditNews.vue'),
        props: true,
      },
      {
        path: "news/detail/:id",
        name: "News-detail",
        component: () => import('../views/closed/News/NewsDetail.vue'),
        props: true,
      },

      {
        path: "events",
        name: "Event-view",
        component: () => import('../views/closed/Events/EventView.vue'),
      },
      {
        path: "events/add",
        name: "Event-add",
        component: () => import('../views/closed/Events/AddEvent.vue'),
      },
      {
        path: "events/edit/:id",
        name: "Event-edit",
        component: () => import('../views/closed/Events/EditEvent.vue'),
        props: true,
      },
      {
        path: "events/detail/:id",
        name: "Event-detail",
        component: () => import('../views/closed/Events/EventDetail.vue'),
        props: true,
      },

      {
        path: "galleries",
        name: "Gallery-view",
        component: () => import('../views/closed/Galleries/GalleryView.vue'),
      },
      {
        path: "galleries/add",
        name: "Gallery-add",
        component: () => import('../views/closed/Galleries/AddGallery.vue'),
      },
      {
        path: "galleries/edit/:id",
        name: "Gallery-edit",
        component: () => import('../views/closed/Galleries/EditGallery.vue'),
        props: true,
      },
      {
        path: "galleries/detail/:id",
        name: "Gallery-detail",
        component: () => import('../views/closed/Galleries/GalleryDetail.vue'),
        props: true,
      },

      {
        path: "categories",
        name: "Category-view",
        component: () => import('../views/closed/Categories/CategoryView.vue'),
      },
      {
        path: "categories/add",
        name: "Category-add",
        component: () => import('../views/closed/Categories/AddCategory.vue'),
      },
      {
        path: "categories/edit/:id",
        name: "Category-edit",
        component: () => import('../views/closed/Categories/EditCategory.vue'),
        props: true,
      },
      {
        path: "categories/detail/:id",
        name: "Category-detail",
        component: () => import('../views/closed/Categories/CategoryDetail.vue'),
        props: true,
      },

      {
        path: "users",
        name: "User-view",
        component: () => import('../views/closed/Users/UserView.vue'),
      },
      {
        path: "users/add",
        name: "User-add",
        component: () => import('../views/closed/Users/AddUser.vue'),
      },
      {
        path: "users/edit/:id",
        name: "User-edit",
        component: () => import('../views/closed/Users/EditUser.vue'),
        props: true,
      },
      {
        path: "users/detail/:id",
        name: "User-detail",
        component: () => import('../views/closed/Users/UserDetail.vue'),
        props: true,
      },

     

    

     
      {
        path: "sites",
        name: "Sites-view",
        component: () => import('../views/closed/sites/SitesView.vue'),
      },
      {
        path: "sites/add",
        name: "Sites-add",
        component: () => import('../views/closed/sites/AddSites.vue'),
      },
      {
        path: "sites/edit/:id",
        name: "Sites-edit",
        component: () => import('../views/closed/sites/EditSites.vue'),
        props: true,
      },
      {
        path: "sites/detail/:id",
        name: "Sites-detail",
        component: () => import('../views/closed/sites/SitesDetail.vue'),
        props: true,
      },

      {
        path: "proporties",
        name: "Property-view",
        component: () => import('../views/closed/Proporties/PropertyView.vue'),
      },
      {
        path: "proporties/add",
        name: "Property-add",
        component: () => import('../views/closed/Proporties/AddProperty.vue'),
      },
      {
        path: "proporties/edit/:id",
        name: "Property-edit",
        component: () => import('../views/closed/Proporties/EditProperty.vue'),
        props: true,
      },
      {
        path: "proporties/detail/:id",
        name: "Property-detail",
        component: () => import('../views/closed/Proporties/PropertyDetail.vue'),
        props: true,
      },





    
      { path: "roles", name: "roles", component: Roles },
      { path: "permissions", name: "permissions", component: Permissions },
      
      { path: "first-dash", name: "first-dash", component: first_dash },
      { path: "messages", name: "messages", component: Messages },
      { path: "inbox", name: "inbox", component: Inbox },
      { path: "notifications", name: "notifications", component: Notifications },
      { path: "notification/:id", name: "notificationDetail", component: notificationDetail },
      { path: "commissions", name: "commissions", component: Commissions },
    ],
  },

  // Catch-all
  { path: "/:pathMatch(.*)*", name: "accessDenied", component: AccessDenied, meta: { requiresGuest: true } },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  const requiresAuth = to.matched.some(record => record.meta.requiresAuth);
  const requiresGuest = to.matched.some(record => record.meta.requiresGuest);
  const requiredRole = to.meta.role;

  if (requiresAuth) {
    if (!isAuthenticated) {
      next("/login");
    } else if (requiredRole && userRole !== requiredRole) {
      localStorage.clear();
      next("/login");
    } else {
      next();
    }
  } else {
    next();
  }
});

export default router;
