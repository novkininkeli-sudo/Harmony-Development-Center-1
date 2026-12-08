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
    path: "/overview/at-a-glance",
    alias: ["/at-a-glance", "/glance", "/overview/glance"],
    name: "OverviewAtAGlance",
    component: () => import("../views/overview/AtAGlanceView.vue"),
  },
  {
    path: "/overview/logo",
    name: "OverviewLogo",
    component: () => import("../views/overview/LogoMeaningView.vue"),
  },
  {
    path: "/overview/symbol",
    redirect: "/overview/logo",
  },
  {
    path: "/overview/logo-meaning",
    redirect: "/overview/logo",
  },
  {
    path: "/overview/history",
    alias: ["/overview/logo-history", "/overview/history-origin", "/overview/origin"],
    name: "OverviewHistory",
    component: () => import("../views/overview/HistoryView.vue"),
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
    path: "/overview/csr",
    name: "OverviewCSR",
    component: () => import("../views/overview/CsrView.vue"),
  },
  {
    path: "/overview/core-values",
    alias: ["/core-values"],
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
    alias: ["/overview/why-kouprengpret", "/overview/why-choose"],
    name: "OverviewWhyHDC",
    component: () => import("../views/overview/WhyHdcView.vue"),
  },
  {
    path: "/overview/why-exist",
    alias: ["/overview/why-hdc-exist", "/overview/why-kouprengpret-exist"],
    name: "OverviewWhyExist",
    component: () => import("../views/overview/WhyHdcView.vue"),
  },
  {
    path: "/overview/biography/:memberSlug?",
    alias: [
      "/overview/biography",
      "/overview/board-biography",
      "/overview/founder-biography"
    ],
    name: "OverviewBiography",
    component: () => import("../views/overview/BiographyView.vue"),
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
  {
    path: "/services/what-we-have-done",
    alias: [
      "/services/missions",
      "/kou-prengpret/what-we-have-done",
      "/kou-prengpret/missions"
    ],
    redirect: "/services/coaching-counselling",
  },

  // C. HDC Merchandise & Products
  {
    path: "/merchandise",
    name: "Merchandise",
    component: () => import("../views/merchandise/index.vue"),
  },
  {
    path: "/products",
    name: "Products",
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
    path: "/facilities/restaurant-cafe",
    alias: ["/facilities/restaurant"],
    name: "FacilityRestaurantCafe",
    component: () => import("../views/restaurant-cafe/index.vue"),
  },
  {
    path: "/facilities/restaurant-cafe/the-shore-cafe",
    alias: ["/facilities/cafe", "/facilities/restaurant-cafe/shore-cafe"],
    name: "FacilityShoreCafe",
    component: () => import("../views/restaurant-cafe/ShoreCafeView.vue"),
  },
  {
    path: "/facilities/restaurant-cafe/lotus-pond",
    alias: ["/facilities/restaurant-cafe/the-lotus-pond"],
    name: "FacilityLotusPond",
    component: () => import("../views/restaurant-cafe/LotusPondView.vue"),
  },
  {
    path: "/facilities/restaurant-cafe/komping-pouy-ler",
    name: "FacilityKompingPouyLer",
    component: () => import("../views/restaurant-cafe/KompingPouyLerView.vue"),
  },
  {
    path: "/facilities/restaurant-cafe/komping-pouy-krom",
    name: "FacilityKompingPouyKrom",
    component: () => import("../views/restaurant-cafe/KompingPouyKromView.vue"),
  },
  {
    path: "/facilities/restaurant-cafe/tilean-bokleak",
    name: "FacilityTileanBokleak",
    component: () => import("../views/restaurant-cafe/TileanBokleakView.vue"),
  },
  {
    path: "/facilities/restaurant-cafe/cc-mart",
    name: "FacilityCCMart",
    component: () => import("../views/restaurant-cafe/CCMartView.vue"),
  },
  {
    path: "/facilities/restaurant-cafe/malisrout",
    alias: ["/facilities/restaurant-cafe/malis-rout", "/facilities/malisrout"],
    name: "FacilityMalisrout",
    component: () => import("../views/restaurant-cafe/MalisroutView.vue"),
  },
  {
    path: "/facilities/restaurant-cafe/lertek",
    alias: ["/facilities/lertek"],
    name: "FacilityLertek",
    component: () => import("../views/restaurant-cafe/LertekView.vue"),
  },
  {
    path: "/facilities/meeting-hall",
    name: "FacilityMeetingHall",
    component: () => import("../views/facilities/MeetingHallView.vue"),
  },
  {
    path: "/facilities/harmony-hall",
    name: "FacilityHarmonyHall",
    component: () => import("../views/facilities/HarmonyHallView.vue"),
  },
  {
    path: "/facilities/recording-studios",
    alias: ["/facilities/sound-recording-studio", "/facilities/sound-recording-system-studio"],
    name: "FacilityRecordingStudios",
    component: () => import("../views/facilities/RecordingStudiosView.vue"),
  },
  {
    path: "/facilities/khmer-wooden-house",
    alias: ["/facilities/khmer-house"],
    name: "FacilityKhmerWoodenHouse",
    component: () => import("../views/accommodation/KhmerHouseView.vue"),
  },
  {
    path: "/facilities/twin-columns",
    name: "FacilityTwinColumns",
    component: () => import("../views/facilities/TwinColumnsView.vue"),
  },

  // Accommodation (Replacing Lveng Chan House)
  {
    path: "/accommodation",
    alias: ["/facilities/accommodation", "/facilities/lveng-chan-house", "/facilities/chann-flats"],
    name: "Accommodation",
    component: () => import("../views/accommodation/index.vue"),
  },
  {
    path: "/accommodation/khmer-house",
    name: "AccommodationKhmerHouse",
    component: () => import("../views/accommodation/KhmerHouseView.vue"),
  },
  {
    path: "/accommodation/longvek-house",
    name: "AccommodationLongvekHouse",
    component: () => import("../views/accommodation/LongvekHouseView.vue"),
  },
  {
    path: "/accommodation/chic-house",
    name: "AccommodationChicHouse",
    component: () => import("../views/accommodation/ChicHouseView.vue"),
  },
  {
    path: "/accommodation/japanese-house",
    name: "AccommodationJapaneseHouse",
    component: () => import("../views/accommodation/JapaneseHouseView.vue"),
  },
  {
    path: "/accommodation/french-house",
    name: "AccommodationFrenchHouse",
    component: () => import("../views/accommodation/FrenchHouseView.vue"),
  },
  {
    path: "/accommodation/grooms-house",
    alias: ["/accommodation/groom-house"],
    name: "AccommodationGroomsHouse",
    component: () => import("../views/accommodation/GroomsHouseView.vue"),
  },
  {
    path: "/accommodation/tens-room",
    alias: ["/accommodation/tent-room", "/accommodation/ten-room", "/accommodation/tent"],
    name: "AccommodationTensRoom",
    component: () => import("../views/accommodation/TensRoomView.vue"),
  },

  // F. Package Product
  {
    path: "/packages",
    name: "Packages",
    component: () => import("../views/packages/index.vue"),
  },
  {
    path: "/packages/a-phear-pi-phea-kou-pren-pret",
    alias: ["/packages/a-phear-pi-phea", "/packages/a-phear-pi-phea-kou-prengpret"],
    name: "PackageAPhearPiPhea",
    component: () => import("../views/packages/APhearPiPheaView.vue"),
  },
  {
    path: "/packages/macro-wedding",
    alias: ["/packages/macro-weeding"],
    name: "PackageMacroWedding",
    component: () => import("../views/packages/MacroWeddingView.vue"),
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
    component: () => import("../views/packages/LargeWeddingView.vue"),
  },
  {
    path: "/packages/transforming-lives",
    alias: ["/packages/transforming-life"],
    name: "PackageTransformingLives",
    component: () => import("../views/packages/TransformingLivesView.vue"),
  },
  {
    path: "/packages/liberation-package",
    alias: ["/packages/romdoh-khluon", "/packages/liberation", "/packages/free-yourself-from-cowardice"],
    name: "PackageLiberation",
    component: () => import("../views/packages/LiberationPackageView.vue"),
  },
  {
    path: "/packages/mean-sambok-tae-rongiea",
    alias: ["/packages/mean-sambok", "/packages/having-a-nest-feeling-cold", "/packages/having-a-nest-but-feeling-cold"],
    name: "PackageMeanSambok",
    component: () => import("../views/packages/MeanSambokView.vue"),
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
    alias: [
      "/kou-prengpret/role-models", 
      "/kou-prengpret/activities/role-models",
      "/kou-prengpret/senior",
      "/kou-prengpret/senior-couples",
      "/kou-prengpret/role-models/senior"
    ],
    name: "KouPrenGPretActivities",
    component: () => import("../views/kou-prengpret/ActivitiesView.vue"),
  },
  {
    path: "/kou-prengpret/junior-couples",
    alias: [
      "/kou-prengpret/junior",
      "/kou-prengpret/role-models/junior",
      "/kou-prengpret/activities/junior"
    ],
    name: "KouPrenGPretJuniorCouples",
    component: () => import("../views/kou-prengpret/JuniorCouplesView.vue"),
  },
  {
    path: "/kou-prengpret/new-couples",
    alias: ["/kou-prengpret/activities/new-couples"],
    name: "KouPrenGPretNewCouples",
    component: () => import("../views/kou-prengpret/NewCouplesView.vue"),
  },
  {
    path: "/kou-prengpret/workshops",
    alias: ["/kou-prengpret/training", "/kou-prengpret/activities/workshops", "/kou-prengpret/activities/activity"],
    name: "KouPrenGPretWorkshops",
    component: () => import("../views/kou-prengpret/WorkshopsView.vue"),
  },
  {
    path: "/kou-prengpret/sponsors",
    alias: [
      "/sponsors",
      "/partners",
      "/kou-prengpret/partners",
      "/kou-prengpret/our-sponsors",
      "/kou-prengpret/our-partners",
      "/our-partners",
      "/our-sponsors"
    ],
    name: "KouPrenGPretSponsors",
    component: () => import("../views/kou-prengpret/SponsorsView.vue"),
  },
  {
    path: "/kou-prengpret/members",
    redirect: "/kou-prengpret",
  },

  // I. Main Events & News
  {
    path: "/events",
    name: "Events",
    component: () => import("../views/events/index.vue"),
  },
  {
    path: "/events/main-events",
    alias: ["/main-events"],
    name: "MainEvents",
    component: () => import("../views/events/MainEventsView.vue"),
  },
  {
    path: "/events/upcoming-events",
    name: "EventsUpcoming",
    component: () => import("../views/events/UpcomingEventsView.vue"),
  },
  {
    path: "/events/announcements",
    name: "EventsAnnouncements",
    component: () => import("../views/events/AnnouncementsView.vue"),
  },
  {
    path: "/events/mou",
    alias: ["/mou", "/events/mou-partnerships"],
    name: "EventsMOU",
    redirect: "/events/mou/min-of-info-2025",
  },
  {
    path: "/events/mou/min-of-info-2025",
    alias: ["/events/mou/ministry-of-information-2025"],
    name: "MouMinInfo2025",
    component: () => import("../views/events/MouDetailView.vue"),
    props: { slug: "min-of-info-2025" }
  },
  {
    path: "/events/mou/min-of-culture-fine-arts",
    alias: ["/events/mou/ministry-of-culture-fine-arts"],
    name: "MouMinArt",
    component: () => import("../views/events/MouDetailView.vue"),
    props: { slug: "min-of-culture-fine-arts" }
  },
  {
    path: "/events/mou/min-of-info-2022",
    alias: ["/events/mou/ministry-of-information-2022"],
    name: "MouMinInfo2022",
    component: () => import("../views/events/MouDetailView.vue"),
    props: { slug: "min-of-info-2022" }
  },
  {
    path: "/events/mou/governor-of-mondulkiri",
    alias: ["/events/mou/courtesy-visit-governor-of-mondulkiri", "/events/mou/mondulkiri"],
    name: "MouMondulkiri",
    component: () => import("../views/events/MouDetailView.vue"),
    props: { slug: "governor-of-mondulkiri" }
  },

  // Public Training & Learning Resources (Goal 4 & Goal 5)
  {
    path: "/training",
    alias: ["/workshops", "/public-training", "/learning-materials"],
    name: "PublicTraining",
    component: () => import("../views/training/PublicTrainingView.vue"),
  },
  {
    path: "/resource-center",
    name: "ResourceCenter",
    component: () => import("../views/training/PublicTrainingView.vue"),
  },

  // Contact
  {
    path: "/contact",
    name: "Contact",
    component: () => import("../views/contact/index.vue"),
  },

  // Share Link Redirects (handles /p and /share/:eventId cleanly in SPA & local dev without 404)
  {
    path: "/p",
    name: "ShareRedirect",
    redirect: (to) => {
      const rawPath = String(to.query.path || "").trim();
      if (rawPath.startsWith("/") && !rawPath.startsWith("//") && !rawPath.includes("..")) {
        return rawPath;
      }
      const eventId = String(to.query.event || "").trim();
      const photo = String(to.query.photo || "").trim();
      if (eventId) {
        const query = { event: eventId };
        if (photo) query.photo = photo;
        return { path: "/events/main-events", query };
      }
      return "/";
    },
  },
  {
    path: "/share/:eventId",
    name: "EventShareRedirect",
    redirect: (to) => ({
      path: "/events/main-events",
      query: { event: String(to.params.eventId || "05-dec-2026") },
    }),
  },

  // Catch-all 404 (Standalone)
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: () => import("../views/NotFoundView.vue"),
    meta: { standalone: true },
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
    // Preserve current scroll position when navigating (do not jump to top)
    return false;
  },
});

// Per-route page title
const routeTitles = {
  Home: 'HDC | Harmony Development Center',
  Overview: 'Overview | HDC',
  OverviewAtAGlance: 'KouPrenGPret at a Glance | HDC',
  OverviewLogo: 'KouPrenGPret Symbol Meaning | HDC',
  OverviewPresident: "President's Message | HDC",
  OverviewPurpose: 'Purpose | HDC',
  OverviewVMG: 'Vision, Mission & Goals | HDC',
  OverviewCoreValues: 'Core Values | HDC',
  OverviewHistoryLocation: 'History & Location | HDC',
  OverviewStructure: 'Organizational Structure | HDC',
  OverviewWhyHDC: 'Why Choose KouPrenGPret? | HDC',
  OverviewWhyExist: 'Why Do KouPrenGPret & HDC Exist? | HDC',
  OverviewBiography: 'Biography of Founder & Board of Directors | HDC',
  Pillars: '3 Main Pillars | HDC',
  PillarsCouples: 'Priceless Couples | HDC',
  PillarsCareers: 'Great Careers | HDC',
  PillarsFamilies: 'Wonderful Families | HDC',
  Services: 'Core Services | HDC',
  ServiceCoachingCounselling: 'Coaching & Counselling | HDC',
  ServiceCapacityBuilding: 'Capacity Building | HDC',
  ServiceMatchmaking: 'Matchmaking | HDC',
  ServiceRecruitment: 'Recruitment | HDC',
  ServiceNetworkingEvents: 'Networking Events | HDC',
  Merchandise: 'Merchandise | HDC',
  Recognition: 'Recognition | HDC',
  RecognitionNational: 'National Collaborations | HDC',
  RecognitionInternational: 'International Collaborations | HDC',
  Facilities: 'Facilities | HDC',
  FacilityKohSlaket: 'Koh Slaket Studios | HDC',
  FacilityWellness: 'Wellness Center | HDC',
  FacilitySwimmingPool: 'Swimming Pool & Gym | HDC',
  FacilityGym: 'Fitness Gym | HDC',
  FacilityMassage: 'Massage & Spa | HDC',
  FacilityRestaurantCafe: 'Restaurant & Café | HDC',
  FacilityShoreCafe: 'The Shore Café | HDC',
  FacilityLotusPond: 'The Lotus Pond Restaurant | HDC',
  FacilityKompingPouyLer: 'Komping Pouy Ler Restaurant | HDC',
  FacilityKompingPouyKrom: 'Komping Pouy Krom Restaurant | HDC',
  FacilityTileanBokleak: 'Tilean Bokleak Grounds | HDC',
  FacilityCCMart: 'C&C Mart | HDC',
  FacilityMalisrout: 'Malisrout ម្លិះរួត | HDC',
  FacilityLertek: 'LERTEK | HDC',
  FacilityMeetingHall: 'Meeting Hall | HDC',
  FacilityHarmonyHall: 'Harmony Hall | HDC',
  FacilityRecordingStudios: 'Recording Studios | HDC',
  Accommodation: 'Accommodation | HDC',
  AccommodationKhmerHouse: 'The Khmer House | HDC',
  AccommodationLongvekHouse: 'The Longvek House | HDC',
  AccommodationChicHouse: 'The Chic House | HDC',
  AccommodationJapaneseHouse: 'The Japanese House | HDC',
  AccommodationFrenchHouse: 'The French House | HDC',
  Packages: 'Package Products | HDC',
  PackageAPhearPiPhea: 'A Phear Pi Phea | HDC',
  PackageMacroWedding: 'Macro Wedding | HDC',
  PackageMicroWedding: 'Micro Wedding | HDC',
  PackageLargeWedding: 'Large Wedding | HDC',
  PackageTransformingLives: 'Transforming Lives | HDC',
  PackageMeanSambok: 'Mean Sambok | HDC',
  PackageRomdohKhluon: 'Romdoh Khluon | HDC',
  PackageParenting: 'Parenting | HDC',
  KouPrenGPret: 'Kou PrenGPret | HDC',
  KouPrenGPretActivities: 'Activities | Kou PrenGPret | HDC',
  KouPrenGPretMembers: 'Members | Kou PrenGPret | HDC',
  KouPrenGPretSponsors: 'Our Partners & Sponsors | ដៃគូសហការ និងឧបត្ថម្ភផ្លូវការ | HDC',
  Events: 'Events & News | HDC',
  EventsUpcoming: 'Upcoming Events | HDC',
  EventsAnnouncements: 'Announcements | HDC',
  PublicTraining: 'Public Training & Resources | HDC',
  ResourceCenter: 'Public Training & Resources | HDC',
  Contact: 'Contact Us | HDC',
  NotFound: '404 - រកមិនឃើញទំព័រ | Page Not Found | HDC',
};

router.afterEach((to) => {
  document.title = routeTitles[to.name] || 'HDC | Harmony Development Center';
});

// Automatic Hover & Touch Prefetching for Instant Navigation
export function setupRoutePrefetch(routerInstance) {
  if (typeof window === 'undefined') return;

  const prefetched = new Set();

  function prefetchRoute(to) {
    if (!to || prefetched.has(to) || to.startsWith('http') || to.startsWith('#') || to.startsWith('mailto:') || to.startsWith('tel:')) return;
    try {
      const resolved = routerInstance.resolve(to);
      if (resolved && resolved.matched.length > 0) {
        prefetched.add(to);
        resolved.matched.forEach((record) => {
          const component = record.components?.default;
          if (typeof component === 'function') {
            component();
          }
        });
      }
    } catch {
      // Ignore resolution errors
    }
  }

  // Preload on mouse hover
  document.addEventListener(
    'mouseover',
    (e) => {
      const link = e.target?.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href && href.startsWith('/')) {
        prefetchRoute(href);
      }
    },
    { passive: true }
  );

  // Preload on touchstart for mobile
  document.addEventListener(
    'touchstart',
    (e) => {
      const link = e.target?.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href && href.startsWith('/')) {
        prefetchRoute(href);
      }
    },
    { passive: true }
  );
}

if (typeof window !== 'undefined') {
  setupRoutePrefetch(router);
}

export default router;

