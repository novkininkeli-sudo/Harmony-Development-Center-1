import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: HomeView,
  },

  // A. Overview
  {
    path: "/overview",
    name: "Overview",
    component: () => import("../views/overview/index.vue"),
  },
  {
    path: "/overview/president",
    name: "OverviewPresident",
    component: () => import("../views/overview/PresidentMessageView.vue"),
  },
  {
    path: "/overview/purpose",
    name: "OverviewPurpose",
    component: () => import("../views/overview/PurposeView.vue"),
  },
  {
    path: "/overview/vmg",
    name: "OverviewVMG",
    component: () => import("../views/overview/VmgView.vue"),
  },
  {
    path: "/overview/core-values",
    name: "OverviewCoreValues",
    component: () => import("../views/overview/CoreValuesView.vue"),
  },
  {
    path: "/overview/history-location",
    name: "OverviewHistoryLocation",
    component: () => import("../views/overview/HistoryLocationView.vue"),
  },
  {
    path: "/overview/structure",
    name: "OverviewStructure",
    component: () => import("../views/overview/StructureView.vue"),
  },
  {
    path: "/overview/why-hdc",
    name: "OverviewWhyHDC",
    component: () => import("../views/overview/WhyHdcView.vue"),
  },

  // B. 3 Main Pillars
  {
    path: "/pillars",
    name: "Pillars",
    component: () => import("../views/pillars/index.vue"),
  },
  {
    path: "/pillars/priceless-couples",
    name: "PillarsCouples",
    component: () => import("../views/pillars/PricelessCouplesView.vue"),
  },
  {
    path: "/pillars/great-careers",
    name: "PillarsCareers",
    component: () => import("../views/pillars/GreatCareersView.vue"),
  },
  {
    path: "/pillars/wonderful-families",
    name: "PillarsFamilies",
    component: () => import("../views/pillars/WonderfulFamiliesView.vue"),
  },

  // C. 5 Main Revenue Streams
  {
    path: "/revenue-streams",
    name: "RevenueStreams",
    component: () => import("../views/revenue/index.vue"),
  },
  {
    path: "/revenue/counselling",
    name: "RevenueCounselling",
    component: () => import("../views/revenue/CounsellingView.vue"),
  },
  {
    path: "/revenue/networking",
    name: "RevenueNetworking",
    component: () => import("../views/revenue/NetworkingView.vue"),
  },
  {
    path: "/revenue/recruitment",
    name: "RevenueRecruitment",
    component: () => import("../views/revenue/RecruitmentView.vue"),
  },
  {
    path: "/revenue/capacity-building",
    name: "RevenueCapacityBuilding",
    component: () => import("../views/revenue/CapacityBuildingView.vue"),
  },
  {
    path: "/revenue/matchmaking",
    name: "RevenueMatchmaking",
    component: () => import("../views/revenue/MatchmakingView.vue"),
  },

  // D. Merchandise
  {
    path: "/merchandise",
    name: "Merchandise",
    component: () => import("../views/merchandise/index.vue"),
  },

  // E. Recognition
  {
    path: "/recognition",
    name: "Recognition",
    component: () => import("../views/recognition/index.vue"),
  },
  {
    path: "/recognition/national",
    name: "RecognitionNational",
    component: () => import("../views/recognition/NationalCollabView.vue"),
  },
  {
    path: "/recognition/international",
    name: "RecognitionInternational",
    component: () => import("../views/recognition/InternationalCollabView.vue"),
  },

  // F. Facilities
  {
    path: "/facilities",
    name: "Facilities",
    component: () => import("../views/facilities/index.vue"),
  },
  {
    path: "/facilities/koh-slaket",
    name: "FacilityKohSlaket",
    component: () => import("../views/facilities/KohSlaketView.vue"),
  },
  {
    path: "/facilities/pool-gym",
    name: "FacilityPoolGym",
    component: () => import("../views/facilities/PoolGymView.vue"),
  },
  {
    path: "/facilities/restaurant",
    name: "FacilityRestaurant",
    component: () => import("../views/facilities/RestaurantView.vue"),
  },
  {
    path: "/facilities/meeting-hall",
    name: "FacilityMeetingHall",
    component: () => import("../views/facilities/MeetingHallView.vue"),
  },
  {
    path: "/facilities/cafe",
    name: "FacilityCafe",
    component: () => import("../views/facilities/CafeView.vue"),
  },
  {
    path: "/facilities/recording-studios",
    name: "FacilityRecordingStudios",
    component: () => import("../views/facilities/RecordingStudiosView.vue"),
  },
  {
    path: "/facilities/chann-flats",
    name: "FacilityChannFlats",
    component: () => import("../views/facilities/ChannFlatsView.vue"),
  },
  {
    path: "/facilities/accommodation",
    name: "FacilityAccommodation",
    component: () => import("../views/facilities/AccommodationView.vue"),
  },

  // G. Packages
  {
    path: "/packages",
    name: "Packages",
    component: () => import("../views/packages/index.vue"),
  },
  {
    path: "/packages/micro-wedding",
    name: "PackageMicroWedding",
    component: () => import("../views/packages/MicroWeddingView.vue"),
  },
  {
    path: "/packages/transforming-life",
    name: "PackageTransformingLife",
    component: () => import("../views/packages/TransformingLifeView.vue"),
  },
  {
    path: "/packages/parenting",
    name: "PackageParenting",
    component: () => import("../views/packages/ParentingView.vue"),
  },

  // H & I. Kou PrenGPret
  {
    path: "/kou-prengpret",
    name: "KouPrenGPret",
    component: () => import("../views/kou-prengpret/index.vue"),
  },
  {
    path: "/kou-prengpret/activities",
    name: "KouPrenGPretActivities",
    component: () => import("../views/kou-prengpret/ActivitiesView.vue"),
  },
  {
    path: "/kou-prengpret/members",
    name: "KouPrenGPretMembers",
    component: () => import("../views/kou-prengpret/MembersListView.vue"),
  },

  // J. Events & Announcements
  {
    path: "/events",
    name: "Events",
    component: () => import("../views/events/index.vue"),
  },
  {
    path: "/events/main-events",
    name: "EventsMain",
    component: () => import("../views/events/MainEventsView.vue"),
  },
  {
    path: "/events/announcements",
    name: "EventsAnnouncements",
    component: () => import("../views/events/AnnouncementsView.vue"),
  },

  // Contact
  {
    path: "/contact",
    name: "Contact",
    component: () => import("../views/contact/index.vue"),
  },

  // Catch-all
  {
    path: "/:pathMatch(.*)*",
    redirect: "/",
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    if (to.hash) {
      return { el: to.hash, behavior: "smooth" };
    }
    // For mobile devices (<= 991px), always scroll to the top of the page on navigation
    if (typeof window !== 'undefined' && window.innerWidth <= 991) {
      return { top: 0, left: 0, behavior: "smooth" };
    }
    return false;
  },
});

export default router;
