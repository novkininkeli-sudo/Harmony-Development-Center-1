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

  // A. 3 Main Pillars
  {
    path: "/pillars",
    name: "Pillars",
    component: () => import("../views/pillars/index.vue"),
  },
  {
    path: "/pillars/priceless-couples",
    alias: ["/pillars/couples"],
    name: "PillarsCouples",
    component: () => import("../views/pillars/CouplesView.vue"),
  },
  {
    path: "/pillars/great-careers",
    alias: ["/pillars/careers"],
    name: "PillarsCareers",
    component: () => import("../views/pillars/CareersView.vue"),
  },
  {
    path: "/pillars/wonderful-families",
    alias: ["/pillars/families"],
    name: "PillarsFamilies",
    component: () => import("../views/pillars/FamiliesView.vue"),
  },

  // B. 5 Main Core Services
  {
    path: "/services",
    alias: ["/revenue-streams", "/revenue"],
    name: "Services",
    component: () => import("../views/services/index.vue"),
  },
  {
    path: "/services/coaching-counselling",
    alias: ["/revenue/counselling", "/services/counselling"],
    name: "ServiceCoachingCounselling",
    component: () => import("../views/services/CoachingCounsellingView.vue"),
  },
  {
    path: "/services/capacity-building",
    alias: ["/revenue/capacity-building"],
    name: "ServiceCapacityBuilding",
    component: () => import("../views/services/CapacityBuildingView.vue"),
  },
  {
    path: "/services/matchmaking",
    alias: ["/revenue/matchmaking"],
    name: "ServiceMatchmaking",
    component: () => import("../views/services/MatchmakingView.vue"),
  },
  {
    path: "/services/recruitment",
    alias: ["/revenue/recruitment"],
    name: "ServiceRecruitment",
    component: () => import("../views/services/RecruitmentView.vue"),
  },
  {
    path: "/services/networking-events",
    alias: ["/revenue/networking", "/services/networking"],
    name: "ServiceNetworkingEvents",
    component: () => import("../views/services/NetworkingEventsView.vue"),
  },

  // C. HDC Merchandise
  {
    path: "/merchandise",
    name: "Merchandise",
    component: () => import("../views/merchandise/index.vue"),
  },

  // D. Recognition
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

  // E. Facilities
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
    path: "/facilities/wellness",
    name: "FacilityWellness",
    component: () => import("../views/facilities/WellnessView.vue"),
  },
  {
    path: "/facilities/wellness/swimming-pool",
    alias: ["/facilities/wellness/pool-gym", "/facilities/pool-gym"],
    name: "FacilitySwimmingPool",
    component: () => import("../views/facilities/SwimmingPoolView.vue"),
  },
  {
    path: "/facilities/wellness/gym",
    name: "FacilityGym",
    component: () => import("../views/facilities/GymView.vue"),
  },
  {
    path: "/facilities/wellness/massage",
    name: "FacilityMassage",
    component: () => import("../views/facilities/MassageView.vue"),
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
    path: "/facilities/lveng-chan-house",
    alias: ["/facilities/chann-flats"],
    name: "FacilityLvengChanHouse",
    component: () => import("../views/facilities/LvengChanHouseView.vue"),
  },
  {
    path: "/facilities/accommodation",
    name: "FacilityAccommodation",
    component: () => import("../views/facilities/AccommodationView.vue"),
  },

  // F. Package Product
  {
    path: "/packages",
    name: "Packages",
    component: () => import("../views/packages/index.vue"),
  },
  {
    path: "/packages/a-phear-pi-phea",
    alias: ["/packages/a-phear-pi-phea-kou-prengpret"],
    name: "PackageAPhearPiPhea",
    component: () => import("../views/packages/MicroWeddingView.vue"),
  },
  {
    path: "/packages/macro-wedding",
    alias: ["/packages/macro-weeding"],
    name: "PackageMacroWedding",
    component: () => import("../views/packages/MicroWeddingView.vue"),
  },
  {
    path: "/packages/micro-wedding",
    name: "PackageMicroWedding",
    component: () => import("../views/packages/MicroWeddingView.vue"),
  },
  {
    path: "/packages/large-wedding",
    alias: ["/packages/large-weeding"],
    name: "PackageLargeWedding",
    component: () => import("../views/packages/MicroWeddingView.vue"),
  },
  {
    path: "/packages/transforming-lives",
    alias: ["/packages/transforming-life"],
    name: "PackageTransformingLives",
    component: () => import("../views/packages/TransformingLivesView.vue"),
  },
  {
    path: "/packages/mean-sambok-tae-rongiea",
    alias: ["/packages/mean-sambok"],
    name: "PackageMeanSambok",
    component: () => import("../views/packages/TransformingLivesView.vue"),
  },
  {
    path: "/packages/romdoh-khluon",
    name: "PackageRomdohKhluon",
    component: () => import("../views/packages/TransformingLivesView.vue"),
  },
  {
    path: "/packages/parenting",
    name: "PackageParenting",
    component: () => import("../views/packages/ParentingView.vue"),
  },

  // G & H. Kou PrenGPret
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

  // I. Main Events & News
  {
    path: "/events",
    name: "Events",
    component: () => import("../views/events/index.vue"),
  },
  {
    path: "/events/upcoming-events",
    alias: ["/events/main-events"],
    name: "EventsUpcoming",
    component: () => import("../views/events/UpcomingEventsView.vue"),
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
    // Keep viewport position, do not jump to top or backward
    return false;
  },
});

export default router;
