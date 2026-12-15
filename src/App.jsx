import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, useParams } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';

import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import GeneralDentistry from './pages/services/GeneralDentistry';
import CosmeticDentistry from './pages/services/CosmeticDentistry';
import RestorativeDentistry from './pages/services/RestorativeDentistry';
import Orthodontics from './pages/services/Orthodontics';
import Specials from './pages/services/Specials';
import Financing from './pages/Financing';
import Blog from './pages/Blog';
import BlogPostPage from './pages/BlogPost';
import NewPatients from './pages/NewPatients';
import Contact from './pages/Contact';
import ServiceAreas from './pages/ServiceAreas';
import ServiceAreasGreenspoint from './pages/service-areas/Greenspoint';
import ImperialValley from './pages/service-areas/ImperialValley';
import Southbrook from './pages/service-areas/Southbrook';
import ColonialHills from './pages/service-areas/ColonialHills';
import GreenRidgeNorth from './pages/service-areas/GreenRidgeNorth';

// English blog post pages, one standalone page per post at /<slug>
import BlogPostMouthguardsSportsBraces from './pages/BlogPostMouthguardsSportsBraces';
import BlogPostDiabetesAndOralHealth from './pages/BlogPostDiabetesAndOralHealth';
import BlogPostToothErosionAcidicDrinks from './pages/BlogPostToothErosionAcidicDrinks';
import BlogPostSmokelessTobaccoMouthEffects from './pages/BlogPostSmokelessTobaccoMouthEffects';
import BlogPostOralPiercingsRisks from './pages/BlogPostOralPiercingsRisks';
import BlogPostTongueScraperDoYouNeedOne from './pages/BlogPostTongueScraperDoYouNeedOne';
import BlogPostDryMouthCausesAndRelief from './pages/BlogPostDryMouthCausesAndRelief';
import BlogPostTeethingSymptomsSafeRelief from './pages/BlogPostTeethingSymptomsSafeRelief';
import BlogPostAvoidCavitiesHolidaySeason from './pages/BlogPostAvoidCavitiesHolidaySeason';
import BlogPostSugarFreeGumXylitolTeeth from './pages/BlogPostSugarFreeGumXylitolTeeth';
import BlogPostWaterFlosserVsFloss from './pages/BlogPostWaterFlosserVsFloss';
import BlogPostNightGuardsTeethGrinding from './pages/BlogPostNightGuardsTeethGrinding';
import BlogPostPacifierThumbSuckingTeeth from './pages/BlogPostPacifierThumbSuckingTeeth';
import BlogPostWisdomTeethPain from './pages/BlogPostWisdomTeethPain';
import BlogPostCankerSoreVsColdSore from './pages/BlogPostCankerSoreVsColdSore';
import BlogPostSwollenGumsCauses from './pages/BlogPostSwollenGumsCauses';
import BlogPostTmjSymptomsJawPain from './pages/BlogPostTmjSymptomsJawPain';
import BlogPostBadBreathCausesAndFixes from './pages/BlogPostBadBreathCausesAndFixes';
import BlogPostDenturesVsBridges from './pages/BlogPostDenturesVsBridges';
import BlogPostChildsFirstDentalVisit from './pages/BlogPostChildsFirstDentalVisit';
import BlogPostDentalSealantsExplained from './pages/BlogPostDentalSealantsExplained';
import BlogPostDentalBondingChippedTooth from './pages/BlogPostDentalBondingChippedTooth';
import BlogPostCrackedOrChippedToothWhatToDo from './pages/BlogPostCrackedOrChippedToothWhatToDo';
import BlogPostRetainersAfterBraces from './pages/BlogPostRetainersAfterBraces';
import BlogPostSensitiveTeethCausesTreatment from './pages/BlogPostSensitiveTeethCausesTreatment';
import BlogPostOralCancerScreeningDentalExam from './pages/BlogPostOralCancerScreeningDentalExam';
import BlogPostDentalCrownsGuide from './pages/BlogPostDentalCrownsGuide';
import BlogPostMaximizingDentalInsuranceBenefits from './pages/BlogPostMaximizingDentalInsuranceBenefits';
import BlogPostUnderstandingDentalFillings from './pages/BlogPostUnderstandingDentalFillings';
import BlogPostRestorativeDentistryGreenspoint from './pages/BlogPostRestorativeDentistryGreenspoint';
import BlogPostCosmeticDentistryRefreshGreenspoint from './pages/BlogPostCosmeticDentistryRefreshGreenspoint';
import BlogPostUnderstandingOrthodontics from './pages/BlogPostUnderstandingOrthodontics';
import BlogPostFamilyDentalCareGreenspoint from './pages/BlogPostFamilyDentalCareGreenspoint';
import BlogPostDailyDentalHabitsHealthySmile from './pages/BlogPostDailyDentalHabitsHealthySmile';
import BlogPostGreenspointDentalNorthHouston from './pages/BlogPostGreenspointDentalNorthHouston';
import BlogPostNewPatientVisitGuide from './pages/BlogPostNewPatientVisitGuide';
import BlogPostBackToSchoolDentalCheckupHouston from './pages/BlogPostBackToSchoolDentalCheckupHouston';
import BlogPostDietAndOralHealth from './pages/BlogPostDietAndOralHealth';
import BlogPostPediatricDentalMythsHouston from './pages/BlogPostPediatricDentalMythsHouston';
import BlogPostIsItTooLateToGoBackToTheDentist5MythsAboutOverdueVisitsDebunked from './pages/BlogPostIsItTooLateToGoBackToTheDentist5MythsAboutOverdueVisitsDebunked';
import BlogPostGumDiseaseWarningSigns from './pages/BlogPostGumDiseaseWarningSigns';
import BlogPostSummerSmileSafetyProtectingTeethSportsOutdoorActivities from './pages/BlogPostSummerSmileSafetyProtectingTeethSportsOutdoorActivities';
import BlogPostNoInsuranceDentalCare from './pages/BlogPostNoInsuranceDentalCare';
import BlogPostImportanceOfBabyTeeth from './pages/BlogPostImportanceOfBabyTeeth';
import BlogPostImplantsVsDentures from './pages/BlogPostImplantsVsDentures';
import BlogPostWhatToEatAfterDentalProcedures from './pages/BlogPostWhatToEatAfterDentalProcedures';
import BlogPostParafunctionalHabitsNeedKnow from './pages/BlogPostParafunctionalHabitsNeedKnow';
import BlogPostElectricToothbrushNeed from './pages/BlogPostElectricToothbrushNeed';
import BlogPostDrinksKeepMouthFresh from './pages/BlogPostDrinksKeepMouthFresh';
import BlogPostLispVsTongueThrustWhatsDifference from './pages/BlogPostLispVsTongueThrustWhatsDifference';
import BlogPostWhatToDoIfYourGumsAreReceding from './pages/BlogPostWhatToDoIfYourGumsAreReceding';
import BlogPostHowToFixOneCrookedTooth from './pages/BlogPostHowToFixOneCrookedTooth';
import BlogPostHowExactlyDoesACavityHurtYourTeeth from './pages/BlogPostHowExactlyDoesACavityHurtYourTeeth';
import BlogPostHowChewingFoodImprovesDentalHealth from './pages/BlogPostHowChewingFoodImprovesDentalHealth';
import BlogPostBlueLightAtDentist from './pages/BlogPostBlueLightAtDentist';
import BlogPostVapingTeethAndGums from './pages/BlogPostVapingTeethAndGums';
import BlogPostWhyAreMyCaninesYellow from './pages/BlogPostWhyAreMyCaninesYellow';
import BlogPostGumDiseaseSignsPrevention from './pages/BlogPostGumDiseaseSignsPrevention';
import BlogPostInvisalignVsBraces from './pages/BlogPostInvisalignVsBraces';
import BlogPostSmileMakeoverGuide from './pages/BlogPostSmileMakeoverGuide';
import BlogPostSaveMoneyDentalCare from './pages/BlogPostSaveMoneyDentalCare';
import BlogPostDentalCareDuringPregnancy from './pages/BlogPostDentalCareDuringPregnancy';
import BlogPostSmokingAffectsTeeth from './pages/BlogPostSmokingAffectsTeeth';
import BlogPostSeniorDentalCare from './pages/BlogPostSeniorDentalCare';
import BlogPostSmileSelfEsteem from './pages/BlogPostSmileSelfEsteem';
import BlogPostDentalCrownsExplained from './pages/BlogPostDentalCrownsExplained';
import BlogPostTeethWhiteningProfessionalVsStore from './pages/BlogPostTeethWhiteningProfessionalVsStore';
import BlogPostCostOfSkippingCheckups from './pages/BlogPostCostOfSkippingCheckups';
import BlogPostRootCanalsExplained from './pages/BlogPostRootCanalsExplained';
import BlogPostOvercomeDentalAnxiety from './pages/BlogPostOvercomeDentalAnxiety';
import BlogPostBilingualDentalCareImportance from './pages/BlogPostBilingualDentalCareImportance';
import BlogPostDentalVeneersGuide from './pages/BlogPostDentalVeneersGuide';
import BlogPostMaximizeDentalInsuranceBenefits from './pages/BlogPostMaximizeDentalInsuranceBenefits';
import BlogPostOralHealthOverallHealth from './pages/BlogPostOralHealthOverallHealth';
import BlogPostBracesForAdults from './pages/BlogPostBracesForAdults';
import BlogPostUnderstandingDentalXrays from './pages/BlogPostUnderstandingDentalXrays';
import BlogPostKidsDentalHabitsGuide from './pages/BlogPostKidsDentalHabitsGuide';
import BlogPostDentalEmergenciesWhatToDo from './pages/BlogPostDentalEmergenciesWhatToDo';
import BlogPostFirstDentalVisitInYears from './pages/BlogPostFirstDentalVisitInYears';
import BlogPostSmileJobInterviews from './pages/BlogPostSmileJobInterviews';
import BlogPostDentalFinancingGuide from './pages/BlogPostDentalFinancingGuide';
import BlogPostHealthySmileSocialLife from './pages/BlogPostHealthySmileSocialLife';

// Spanish pages
import HomeES from './pages/es/Home';
import AboutES from './pages/es/About';
import ServicesES from './pages/es/Services';
import FinancingES from './pages/es/Financing';
import NewPatientsES from './pages/es/NewPatients';
import ContactES from './pages/es/Contact';
import BlogES from './pages/es/Blog';
import BlogPostPageES from './pages/es/BlogPost';
import GeneralDentistryES from './pages/es/services/GeneralDentistry';
import CosmeticDentistryES from './pages/es/services/CosmeticDentistry';
import RestorativeDentistryES from './pages/es/services/RestorativeDentistry';
import OrthodonticsES from './pages/es/services/Orthodontics';
import ServiceAreasES from './pages/es/service-areas/ServiceAreas';
import GreenspointES from './pages/es/service-areas/Greenspoint';
import ImperialValleyES from './pages/es/service-areas/ImperialValley';
import SouthbrookES from './pages/es/service-areas/Southbrook';
import ColonialHillsES from './pages/es/service-areas/ColonialHills';
import GreenRidgeNorthES from './pages/es/service-areas/GreenRidgeNorth';

// Temporary adapter: keeps the old /blog/<slug> address working until the
// Spanish batch removes the dynamic blog routes. The template itself takes the
// slug as a prop only.
const LegacyBlogPostRoute = () => {
  const { slug } = useParams();
  return <BlogPostPage slug={slug} />;
};

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      navigateToLogin();
      return null;
    }
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/general" element={<GeneralDentistry />} />
        <Route path="/services/cosmetic" element={<CosmeticDentistry />} />
        <Route path="/services/restorative" element={<RestorativeDentistry />} />
        <Route path="/services/orthodontics" element={<Orthodontics />} />
        <Route path="/services/specials" element={<Specials />} />
        <Route path="/financing" element={<Financing />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<LegacyBlogPostRoute />} />
        <Route path="/new-patients" element={<NewPatients />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/service-areas" element={<ServiceAreas />} />
        <Route path="/service-areas/greenspoint" element={<ServiceAreasGreenspoint />} />
        <Route path="/service-areas/imperial-valley" element={<ImperialValley />} />
        <Route path="/service-areas/southbrook" element={<Southbrook />} />
        <Route path="/service-areas/colonial-hills" element={<ColonialHills />} />
        <Route path="/service-areas/green-ridge-north" element={<GreenRidgeNorth />} />

        {/* English blog posts at /<slug> */}
        <Route path="/mouthguards-sports-braces" element={<BlogPostMouthguardsSportsBraces />} />
        <Route path="/diabetes-and-oral-health" element={<BlogPostDiabetesAndOralHealth />} />
        <Route path="/tooth-erosion-acidic-drinks" element={<BlogPostToothErosionAcidicDrinks />} />
        <Route path="/smokeless-tobacco-mouth-effects" element={<BlogPostSmokelessTobaccoMouthEffects />} />
        <Route path="/oral-piercings-risks" element={<BlogPostOralPiercingsRisks />} />
        <Route path="/tongue-scraper-do-you-need-one" element={<BlogPostTongueScraperDoYouNeedOne />} />
        <Route path="/dry-mouth-causes-and-relief" element={<BlogPostDryMouthCausesAndRelief />} />
        <Route path="/teething-symptoms-safe-relief" element={<BlogPostTeethingSymptomsSafeRelief />} />
        <Route path="/avoid-cavities-holiday-season" element={<BlogPostAvoidCavitiesHolidaySeason />} />
        <Route path="/sugar-free-gum-xylitol-teeth" element={<BlogPostSugarFreeGumXylitolTeeth />} />
        <Route path="/water-flosser-vs-floss" element={<BlogPostWaterFlosserVsFloss />} />
        <Route path="/night-guards-teeth-grinding" element={<BlogPostNightGuardsTeethGrinding />} />
        <Route path="/pacifier-thumb-sucking-teeth" element={<BlogPostPacifierThumbSuckingTeeth />} />
        <Route path="/wisdom-teeth-pain" element={<BlogPostWisdomTeethPain />} />
        <Route path="/canker-sore-vs-cold-sore" element={<BlogPostCankerSoreVsColdSore />} />
        <Route path="/swollen-gums-causes" element={<BlogPostSwollenGumsCauses />} />
        <Route path="/tmj-symptoms-jaw-pain" element={<BlogPostTmjSymptomsJawPain />} />
        <Route path="/bad-breath-causes-and-fixes" element={<BlogPostBadBreathCausesAndFixes />} />
        <Route path="/dentures-vs-bridges" element={<BlogPostDenturesVsBridges />} />
        <Route path="/childs-first-dental-visit" element={<BlogPostChildsFirstDentalVisit />} />
        <Route path="/dental-sealants-explained" element={<BlogPostDentalSealantsExplained />} />
        <Route path="/dental-bonding-chipped-tooth" element={<BlogPostDentalBondingChippedTooth />} />
        <Route path="/cracked-or-chipped-tooth-what-to-do" element={<BlogPostCrackedOrChippedToothWhatToDo />} />
        <Route path="/retainers-after-braces" element={<BlogPostRetainersAfterBraces />} />
        <Route path="/sensitive-teeth-causes-treatment" element={<BlogPostSensitiveTeethCausesTreatment />} />
        <Route path="/oral-cancer-screening-dental-exam" element={<BlogPostOralCancerScreeningDentalExam />} />
        <Route path="/dental-crowns-guide" element={<BlogPostDentalCrownsGuide />} />
        <Route path="/maximizing-dental-insurance-benefits" element={<BlogPostMaximizingDentalInsuranceBenefits />} />
        <Route path="/understanding-dental-fillings" element={<BlogPostUnderstandingDentalFillings />} />
        <Route path="/restorative-dentistry-greenspoint" element={<BlogPostRestorativeDentistryGreenspoint />} />
        <Route path="/cosmetic-dentistry-refresh-greenspoint" element={<BlogPostCosmeticDentistryRefreshGreenspoint />} />
        <Route path="/understanding-orthodontics" element={<BlogPostUnderstandingOrthodontics />} />
        <Route path="/family-dental-care-greenspoint" element={<BlogPostFamilyDentalCareGreenspoint />} />
        <Route path="/daily-dental-habits-healthy-smile" element={<BlogPostDailyDentalHabitsHealthySmile />} />
        <Route path="/greenspoint-dental-north-houston" element={<BlogPostGreenspointDentalNorthHouston />} />
        <Route path="/new-patient-visit-guide" element={<BlogPostNewPatientVisitGuide />} />
        <Route path="/back-to-school-dental-checkup-houston" element={<BlogPostBackToSchoolDentalCheckupHouston />} />
        <Route path="/diet-and-oral-health" element={<BlogPostDietAndOralHealth />} />
        <Route path="/pediatric-dental-myths-houston" element={<BlogPostPediatricDentalMythsHouston />} />
        <Route path="/is-it-too-late-to-go-back-to-the-dentist-5-myths-about-overdue-visits-debunked" element={<BlogPostIsItTooLateToGoBackToTheDentist5MythsAboutOverdueVisitsDebunked />} />
        <Route path="/gum-disease-warning-signs" element={<BlogPostGumDiseaseWarningSigns />} />
        <Route path="/summer-smile-safety-protecting-teeth-sports-outdoor-activities" element={<BlogPostSummerSmileSafetyProtectingTeethSportsOutdoorActivities />} />
        <Route path="/no-insurance-dental-care" element={<BlogPostNoInsuranceDentalCare />} />
        <Route path="/importance-of-baby-teeth" element={<BlogPostImportanceOfBabyTeeth />} />
        <Route path="/implants-vs-dentures" element={<BlogPostImplantsVsDentures />} />
        <Route path="/what-to-eat-after-dental-procedures" element={<BlogPostWhatToEatAfterDentalProcedures />} />
        <Route path="/parafunctional-habits-need-know" element={<BlogPostParafunctionalHabitsNeedKnow />} />
        <Route path="/electric-toothbrush-need" element={<BlogPostElectricToothbrushNeed />} />
        <Route path="/drinks-keep-mouth-fresh" element={<BlogPostDrinksKeepMouthFresh />} />
        <Route path="/lisp-vs-tongue-thrust-whats-difference" element={<BlogPostLispVsTongueThrustWhatsDifference />} />
        <Route path="/what-to-do-if-your-gums-are-receding" element={<BlogPostWhatToDoIfYourGumsAreReceding />} />
        <Route path="/how-to-fix-one-crooked-tooth" element={<BlogPostHowToFixOneCrookedTooth />} />
        <Route path="/how-exactly-does-a-cavity-hurt-your-teeth" element={<BlogPostHowExactlyDoesACavityHurtYourTeeth />} />
        <Route path="/how-chewing-food-improves-dental-health" element={<BlogPostHowChewingFoodImprovesDentalHealth />} />
        <Route path="/blue-light-at-dentist" element={<BlogPostBlueLightAtDentist />} />
        <Route path="/vaping-teeth-and-gums" element={<BlogPostVapingTeethAndGums />} />
        <Route path="/why-are-my-canines-yellow" element={<BlogPostWhyAreMyCaninesYellow />} />
        <Route path="/gum-disease-signs-prevention" element={<BlogPostGumDiseaseSignsPrevention />} />
        <Route path="/invisalign-vs-braces" element={<BlogPostInvisalignVsBraces />} />
        <Route path="/smile-makeover-guide" element={<BlogPostSmileMakeoverGuide />} />
        <Route path="/save-money-dental-care" element={<BlogPostSaveMoneyDentalCare />} />
        <Route path="/dental-care-during-pregnancy" element={<BlogPostDentalCareDuringPregnancy />} />
        <Route path="/smoking-affects-teeth" element={<BlogPostSmokingAffectsTeeth />} />
        <Route path="/senior-dental-care" element={<BlogPostSeniorDentalCare />} />
        <Route path="/smile-self-esteem" element={<BlogPostSmileSelfEsteem />} />
        <Route path="/dental-crowns-explained" element={<BlogPostDentalCrownsExplained />} />
        <Route path="/teeth-whitening-professional-vs-store" element={<BlogPostTeethWhiteningProfessionalVsStore />} />
        <Route path="/cost-of-skipping-checkups" element={<BlogPostCostOfSkippingCheckups />} />
        <Route path="/root-canals-explained" element={<BlogPostRootCanalsExplained />} />
        <Route path="/overcome-dental-anxiety" element={<BlogPostOvercomeDentalAnxiety />} />
        <Route path="/bilingual-dental-care-importance" element={<BlogPostBilingualDentalCareImportance />} />
        <Route path="/dental-veneers-guide" element={<BlogPostDentalVeneersGuide />} />
        <Route path="/maximize-dental-insurance-benefits" element={<BlogPostMaximizeDentalInsuranceBenefits />} />
        <Route path="/oral-health-overall-health" element={<BlogPostOralHealthOverallHealth />} />
        <Route path="/braces-for-adults" element={<BlogPostBracesForAdults />} />
        <Route path="/understanding-dental-xrays" element={<BlogPostUnderstandingDentalXrays />} />
        <Route path="/kids-dental-habits-guide" element={<BlogPostKidsDentalHabitsGuide />} />
        <Route path="/dental-emergencies-what-to-do" element={<BlogPostDentalEmergenciesWhatToDo />} />
        <Route path="/first-dental-visit-in-years" element={<BlogPostFirstDentalVisitInYears />} />
        <Route path="/smile-job-interviews" element={<BlogPostSmileJobInterviews />} />
        <Route path="/dental-financing-guide" element={<BlogPostDentalFinancingGuide />} />
        <Route path="/healthy-smile-social-life" element={<BlogPostHealthySmileSocialLife />} />

        {/* Spanish routes */}
        <Route path="/es" element={<HomeES />} />
        <Route path="/es/acerca" element={<AboutES />} />
        <Route path="/es/servicios" element={<ServicesES />} />
        <Route path="/es/servicios/general" element={<GeneralDentistryES />} />
        <Route path="/es/servicios/cosmetica" element={<CosmeticDentistryES />} />
        <Route path="/es/servicios/restauracion" element={<RestorativeDentistryES />} />
        <Route path="/es/servicios/ortodoncia" element={<OrthodonticsES />} />
        <Route path="/es/financiacion" element={<FinancingES />} />
        <Route path="/es/nuevos-pacientes" element={<NewPatientsES />} />
        <Route path="/es/blog" element={<BlogES />} />
        <Route path="/es/blog/:slug" element={<BlogPostPageES />} />
        <Route path="/es/contacto" element={<ContactES />} />
        <Route path="/es/areas-de-servicio" element={<ServiceAreasES />} />
        <Route path="/es/areas-de-servicio/greenspoint" element={<GreenspointES />} />
        <Route path="/es/areas-de-servicio/imperial-valley" element={<ImperialValleyES />} />
        <Route path="/es/areas-de-servicio/southbrook" element={<SouthbrookES />} />
        <Route path="/es/areas-de-servicio/colonial-hills" element={<ColonialHillsES />} />
        <Route path="/es/areas-de-servicio/green-ridge-north" element={<GreenRidgeNorthES />} />

        <Route path="*" element={<PageNotFound />} />
      </Route>
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App