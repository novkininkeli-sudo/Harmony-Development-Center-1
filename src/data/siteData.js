import { commonData } from './common.js';
import { overviewData } from './overview.js';
import { pillarsData } from './pillars.js';
import { packagesData } from './packages.js';
import { kouPrengpretData } from './kouPrengpret.js';
import { recognitionData } from './recognition.js';
import { facilitiesData } from './facilities.js';
import { eventsData } from './events.js';
import { revenueData } from './revenue.js';
import { merchandiseData } from './merchandise.js';
import { publicTrainingData } from './publicTraining.js';

export const siteData = {
  km: {
    brand: commonData.km.brand,
    nav: commonData.km.nav,
    campuses: commonData.km.campuses,
    footer: commonData.km.footer,
    overview: overviewData.km,
    pillars: pillarsData.km,
    revenue: revenueData.km,
    merchandise: merchandiseData.km,
    recognition: recognitionData.km,
    facilities: facilitiesData.km,
    packages: packagesData.km,
    kouPrenGPret: kouPrengpretData.km,
    events: eventsData.km,
    publicTraining: publicTrainingData.km,
  },
  en: {
    brand: commonData.en.brand,
    nav: commonData.en.nav,
    campuses: commonData.en.campuses,
    footer: commonData.en.footer,
    overview: overviewData.en,
    pillars: pillarsData.en,
    revenue: revenueData.en,
    merchandise: merchandiseData.en,
    recognition: recognitionData.en,
    facilities: facilitiesData.en,
    packages: packagesData.en,
    kouPrenGPret: kouPrengpretData.en,
    events: eventsData.en,
    publicTraining: publicTrainingData.en,
  }
};
