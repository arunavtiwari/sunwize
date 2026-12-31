import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import SharePost from "@/components/Blog/SharePost";
import TagButton from "@/components/Blog/TagButton";
import OnGridVsOffGridSolarIndia from "@/app/blog-content/on-grid-vs-off-grid-solar-india";
import SolarSubsidySchemesIndia from "@/app/blog-content/solar-subsidy-schemes-india-2025";
import SolarPowerPlantSavingsIndia from "@/app/blog-content/solar-power-plant-savings-india";
import SolarWaterHeatersVsElectricGeysers from "@/app/blog-content/solar-water-heaters-vs-electric-geysers-2025";
import SolarForAgriculture from "@/app/blog-content/solar-for-agriculture-indian-farmers";
import SolarPanelPriceLucknowGuide from "@/app/blog-content/solar-panel-price-lucknow-guide";
import PmSuryaGharYojana2026 from "@/app/blog-content/pm-surya-ghar-yojana-2025";
import BestSolarPanelsIndia2026 from "@/app/blog-content/best-solar-panels-india-2025";
import SolarPanelMaintenanceIndia from "@/app/blog-content/solar-panel-maintenance-india";
import SolarForSmallBusinessesUp from "@/app/blog-content/solar-for-small-businesses-up";
import SolarBatteryStorageIndia2026 from "@/app/blog-content/solar-battery-storage-india-2026";
import NetMeteringGuideUppcl from "@/app/blog-content/net-metering-guide-uppcl";
import SolarForApartmentsIndia from "@/app/blog-content/solar-for-apartments-india";
import SolarPerformanceWinterNorthIndia from "@/app/blog-content/solar-performance-winter-north-india";
import PmKusumSolarPumpUp from "@/app/blog-content/pm-kusum-solar-pump-up";
import SolarInverterBuyingGuideIndia from "@/app/blog-content/solar-inverter-buying-guide-india";
import SolarEmiFinancingIndia from "@/app/blog-content/solar-emi-financing-india";
import CommercialSolarRooftopUp from "@/app/blog-content/commercial-solar-rooftop-up";
import SolarSavingsLucknow from "@/app/blog-content/solar-savings-lucknow";
import SolarSubsidyApplyUppcl2026 from "@/app/blog-content/solar-subsidy-apply-uppcl-2026";
import SolarForSchoolsCollegesUp from "@/app/blog-content/solar-for-schools-colleges-up";
import SolarPanelLifespanIndia from "@/app/blog-content/solar-panel-lifespan-india";
import HybridSolarSystemIndia from "@/app/blog-content/hybrid-solar-system-india";
import SolarRooftopVsGroundMount from "@/app/blog-content/solar-rooftop-vs-ground-mount";
import SolarEvChargingUp from "@/app/blog-content/solar-ev-charging-up";
import SolarVsGeneratorLucknow from "@/app/blog-content/solar-vs-generator-lucknow";
import SolarAcLucknow from "@/app/blog-content/solar-ac-lucknow";
import SolarColdStorageUp from "@/app/blog-content/solar-cold-storage-up";
import SolarForHousingSocietiesUp from "@/app/blog-content/solar-for-housing-societies-up";
import SolarForHospitalsClinicsUp from "@/app/blog-content/solar-for-hospitals-clinics-up";
import SolarForDairyFarmsUp from "@/app/blog-content/solar-for-dairy-farms-up";
import SolarForFactoriesUp from "@/app/blog-content/solar-for-factories-up";
import SolarForHotelsRestaurantsUp from "@/app/blog-content/solar-for-hotels-restaurants-up";
import SolarForPetrolPumpsUp from "@/app/blog-content/solar-for-petrol-pumps-up";
import SolarForWarehousesUp2026 from "@/app/blog-content/solar-for-warehouses-up-2026";
import SolarForBuildersDevelopersUp from "@/app/blog-content/solar-for-builders-developers-up";
import SolarSystemSizingGuideUp from "@/app/blog-content/solar-system-sizing-guide-up";
import SolarForCoachingInstitutesUp from "@/app/blog-content/solar-for-coaching-institutes-up";
import SolarForMarriageHallsUp from "@/app/blog-content/solar-for-marriage-halls-up";
import SolarWaterPumpBorewellUp from "@/app/blog-content/solar-water-pump-borewell-up";
import SolarForShopsRetailUp from "@/app/blog-content/solar-for-shops-retail-up";
import SolarForOfficesUp from "@/app/blog-content/solar-for-offices-up";
import SolarForReligiousInstitutionsUp from "@/app/blog-content/solar-for-religious-institutions-up";
import HowToChooseSolarInstallerUp2026 from "@/app/blog-content/how-to-choose-solar-installer-up-2026";
import SolarForRentedHomesUp from "@/app/blog-content/solar-for-rented-homes-up";
import SolarPanelCleaningUp2026 from "@/app/blog-content/solar-panel-cleaning-up-2026";
import SolarPostMonsoonCheckupUp from "@/app/blog-content/solar-post-monsoon-checkup-up";
import LucknowTopSolarDistrictIndia from "@/app/blog-content/lucknow-top-solar-district-india";
import SolarCommonMistakesIndia2026 from "@/app/blog-content/solar-common-mistakes-india-2026";
import HowToReadNetMeteringBillUppcl from "@/app/blog-content/how-to-read-net-metering-bill-uppcl";
import SolarPreWinterChecklistUp from "@/app/blog-content/solar-pre-winter-checklist-up";
import SolarMythsIndiaBusted from "@/app/blog-content/solar-myths-india-busted";
import SolarMonitoringAppsIndia from "@/app/blog-content/solar-monitoring-apps-india";
import SolarInstallationTimelineIndia from "@/app/blog-content/solar-installation-timeline-india";
import SolarGstIndia2026 from "@/app/blog-content/solar-gst-india-2026";
import SolarHomeResaleValueIndia from "@/app/blog-content/solar-home-resale-value-india";
import SolarLoanBanksUp2026 from "@/app/blog-content/solar-loan-banks-up-2026";
import Solar40PercentDepreciationIndia from "@/app/blog-content/solar-40-percent-depreciation-india";
import BifacialSolarPanelsIndia2026 from "@/app/blog-content/bifacial-solar-panels-india-2026";
import SolarForFlourMillsUp from "@/app/blog-content/solar-for-flour-mills-up";
import SolarForAutoWorkshopsUp from "@/app/blog-content/solar-for-auto-workshops-up";
import SolarForGymsFitnessUp from "@/app/blog-content/solar-for-gyms-fitness-up";
import SolarForGuestHousesUp from "@/app/blog-content/solar-for-guest-houses-up";
import SolarForRiceMillsUp from "@/app/blog-content/solar-for-rice-mills-up";
import SolarScamsUp2026 from "@/app/blog-content/solar-scams-up-2026";
import UppclDiscomAreasSolarGuide from "@/app/blog-content/uppcl-discom-areas-solar-guide";
import SolarSecondHandPanelsIndia from "@/app/blog-content/solar-second-hand-panels-india";
import SolarStringVsMicroinverterIndia from "@/app/blog-content/solar-string-vs-microinverter-india";
import SolarForTextileWeavingUp from "@/app/blog-content/solar-for-textile-weaving-up";
import SolarSummerPrepUp from "@/app/blog-content/solar-summer-prep-up";
import SolarForHostelsPgUp from "@/app/blog-content/solar-for-hostels-pg-up";
import SolarPanelWarrantyIndia2026 from "@/app/blog-content/solar-panel-warranty-india-2026";
import SolarPaybackPeriodIndia2026 from "@/app/blog-content/solar-payback-period-india-2026";
import SolarPanelDirectionTiltUp from "@/app/blog-content/solar-panel-direction-tilt-up";
import SolarBirdProtectionUp from "@/app/blog-content/solar-bird-protection-up";
import SolarPanelQualityCheckIndia from "@/app/blog-content/solar-panel-quality-check-india";
import SolarUpgradeExpandIndia from "@/app/blog-content/solar-upgrade-expand-india";
import SolarPanelsSummerHeatUp2026 from "@/app/blog-content/solar-panels-summer-heat-up-2026";
import SolarForIceFactoriesUp from "@/app/blog-content/solar-for-ice-factories-up";
import SolarForPoultryFarmsUp from "@/app/blog-content/solar-for-poultry-farms-up";
import SolarForSweetShopsUp from "@/app/blog-content/solar-for-sweet-shops-up";
import SolarForPharmaciesMedicalStoresUp from "@/app/blog-content/solar-for-pharmacies-medical-stores-up";
import SolarMonsoonPerformanceUp from "@/app/blog-content/solar-monsoon-performance-up";
import SolarForPrintingPressesUp from "@/app/blog-content/solar-for-printing-presses-up";
import SolarForBrickKilnsUp from "@/app/blog-content/solar-for-brick-kilns-up";
import SolarForOilMillsUp from "@/app/blog-content/solar-for-oil-mills-up";
import SolarForGaushalaUp from "@/app/blog-content/solar-for-gaushala-cattle-shed-up";
import SolarForBeautySaloursParloursUp from "@/app/blog-content/solar-for-beauty-salons-parlours-up";
import SolarFogSeasonPerformanceUp from "@/app/blog-content/solar-fog-season-performance-up";
import SolarNewHomeConstructionUp from "@/app/blog-content/solar-new-home-construction-up";
import SolarRoofStructuralLoadIndia from "@/app/blog-content/solar-roof-structural-load-india";
import SolarForDhabasRoadsideUp from "@/app/blog-content/solar-for-dhabas-roadside-up";
import SolarForSugarcaneMillsUp from "@/app/blog-content/solar-for-sugarcane-mills-up";
import SolarForPlasticFactoriesUp from "@/app/blog-content/solar-for-plastic-factories-up";
import SolarForFoodProcessingUnitsUp from "@/app/blog-content/solar-for-food-processing-units-up";
import SolarForLeatherIndustryKanpurUp from "@/app/blog-content/solar-for-leather-industry-kanpur-up";
import SolarForHosieryGarmentUnitsUp from "@/app/blog-content/solar-for-hosiery-garment-units-up";
import SolarForFootwearFactoriesAgraUp from "@/app/blog-content/solar-for-footwear-factories-agra-up";
import SolarForSteelFabricationUp from "@/app/blog-content/solar-for-steel-fabrication-up";
import SolarForChikankariEmbroideryUnitsUp from "@/app/blog-content/solar-for-chikankari-embroidery-units-up";
import SolarForDiagnosticLabsUp from "@/app/blog-content/solar-for-diagnostic-labs-up";
import SolarForSupermarketsHypermarketsUp2026 from "@/app/blog-content/solar-for-supermarkets-hypermarkets-up-2026";
import SolarForCableWireManufacturersUp from "@/app/blog-content/solar-for-cable-wire-manufacturers-up";
import SolarForBakeriesUp from "@/app/blog-content/solar-for-bakeries-up";
import SolarForCscCyberCafesUp from "@/app/blog-content/solar-for-csc-cyber-cafes-up";
import SolarForBankBranchesAtmUp from "@/app/blog-content/solar-for-bank-branches-atm-up";
import SolarForDryCleanersLaundriesUp from "@/app/blog-content/solar-for-dry-cleaners-laundries-up";
import SolarForTailoringBoutiquesUp from "@/app/blog-content/solar-for-tailoring-boutiques-up";
import BlogCover from "@/components/Blog/BlogCover";
import blogData from "@/components/Blog/blogData";

const blogContentComponents = {
  "on-grid-vs-off-grid-solar-india": OnGridVsOffGridSolarIndia,
  "solar-subsidy-schemes-india-2026": SolarSubsidySchemesIndia,
  "solar-power-plant-savings-india": SolarPowerPlantSavingsIndia,
  "solar-water-heaters-vs-electric-geysers-2026": SolarWaterHeatersVsElectricGeysers,
  "solar-for-agriculture-indian-farmers": SolarForAgriculture,
  "solar-panel-price-lucknow-guide": SolarPanelPriceLucknowGuide,
  "pm-surya-ghar-yojana-2026": PmSuryaGharYojana2026,
  "best-solar-panels-india-2026": BestSolarPanelsIndia2026,
  "solar-panel-maintenance-india": SolarPanelMaintenanceIndia,
  "solar-for-small-businesses-up": SolarForSmallBusinessesUp,
  "solar-battery-storage-india-2026": SolarBatteryStorageIndia2026,
  "net-metering-guide-uppcl": NetMeteringGuideUppcl,
  "solar-for-apartments-india": SolarForApartmentsIndia,
  "solar-performance-winter-north-india": SolarPerformanceWinterNorthIndia,
  "pm-kusum-solar-pump-up": PmKusumSolarPumpUp,
  "solar-inverter-buying-guide-india": SolarInverterBuyingGuideIndia,
  "solar-emi-financing-india": SolarEmiFinancingIndia,
  "commercial-solar-rooftop-up": CommercialSolarRooftopUp,
  "solar-savings-lucknow": SolarSavingsLucknow,
  "solar-subsidy-apply-uppcl-2026": SolarSubsidyApplyUppcl2026,
  "solar-for-schools-colleges-up": SolarForSchoolsCollegesUp,
  "solar-panel-lifespan-india": SolarPanelLifespanIndia,
  "hybrid-solar-system-india": HybridSolarSystemIndia,
  "solar-rooftop-vs-ground-mount": SolarRooftopVsGroundMount,
  "solar-ev-charging-up": SolarEvChargingUp,
  "solar-vs-generator-lucknow": SolarVsGeneratorLucknow,
  "solar-ac-lucknow": SolarAcLucknow,
  "solar-cold-storage-up": SolarColdStorageUp,
  "solar-for-housing-societies-up": SolarForHousingSocietiesUp,
  "solar-for-hospitals-clinics-up": SolarForHospitalsClinicsUp,
  "solar-for-dairy-farms-up": SolarForDairyFarmsUp,
  "solar-for-factories-up": SolarForFactoriesUp,
  "solar-for-hotels-restaurants-up": SolarForHotelsRestaurantsUp,
  "solar-for-petrol-pumps-up": SolarForPetrolPumpsUp,
  "solar-for-warehouses-up-2026": SolarForWarehousesUp2026,
  "solar-for-builders-developers-up": SolarForBuildersDevelopersUp,
  "solar-system-sizing-guide-up": SolarSystemSizingGuideUp,
  "solar-for-coaching-institutes-up": SolarForCoachingInstitutesUp,
  "solar-for-marriage-halls-up": SolarForMarriageHallsUp,
  "solar-water-pump-borewell-up": SolarWaterPumpBorewellUp,
  "solar-for-shops-retail-up": SolarForShopsRetailUp,
  "solar-for-offices-up": SolarForOfficesUp,
  "solar-for-religious-institutions-up": SolarForReligiousInstitutionsUp,
  "how-to-choose-solar-installer-up-2026": HowToChooseSolarInstallerUp2026,
  "solar-for-rented-homes-up": SolarForRentedHomesUp,
  "solar-panel-cleaning-up-2026": SolarPanelCleaningUp2026,
  "solar-post-monsoon-checkup-up": SolarPostMonsoonCheckupUp,
  "lucknow-top-solar-district-india": LucknowTopSolarDistrictIndia,
  "solar-common-mistakes-india-2026": SolarCommonMistakesIndia2026,
  "how-to-read-net-metering-bill-uppcl": HowToReadNetMeteringBillUppcl,
  "solar-pre-winter-checklist-up": SolarPreWinterChecklistUp,
  "solar-myths-india-busted": SolarMythsIndiaBusted,
  "solar-monitoring-apps-india": SolarMonitoringAppsIndia,
  "solar-installation-timeline-india": SolarInstallationTimelineIndia,
  "solar-gst-india-2026": SolarGstIndia2026,
  "solar-home-resale-value-india": SolarHomeResaleValueIndia,
  "solar-loan-banks-up-2026": SolarLoanBanksUp2026,
  "solar-40-percent-depreciation-india": Solar40PercentDepreciationIndia,
  "bifacial-solar-panels-india-2026": BifacialSolarPanelsIndia2026,
  "solar-for-flour-mills-up": SolarForFlourMillsUp,
  "solar-for-auto-workshops-up": SolarForAutoWorkshopsUp,
  "solar-for-gyms-fitness-up": SolarForGymsFitnessUp,
  "solar-for-guest-houses-up": SolarForGuestHousesUp,
  "solar-for-rice-mills-up": SolarForRiceMillsUp,
  "solar-scams-up-2026": SolarScamsUp2026,
  "uppcl-discom-areas-solar-guide": UppclDiscomAreasSolarGuide,
  "solar-second-hand-panels-india": SolarSecondHandPanelsIndia,
  "solar-string-vs-microinverter-india": SolarStringVsMicroinverterIndia,
  "solar-for-textile-weaving-up": SolarForTextileWeavingUp,
  "solar-summer-prep-up": SolarSummerPrepUp,
  "solar-for-hostels-pg-up": SolarForHostelsPgUp,
  "solar-panel-warranty-india-2026": SolarPanelWarrantyIndia2026,
  "solar-payback-period-india-2026": SolarPaybackPeriodIndia2026,
  "solar-panel-direction-tilt-up": SolarPanelDirectionTiltUp,
  "solar-bird-protection-up": SolarBirdProtectionUp,
  "solar-panel-quality-check-india": SolarPanelQualityCheckIndia,
  "solar-upgrade-expand-india": SolarUpgradeExpandIndia,
  "solar-panels-summer-heat-up-2026": SolarPanelsSummerHeatUp2026,
  "solar-for-ice-factories-up": SolarForIceFactoriesUp,
  "solar-for-poultry-farms-up": SolarForPoultryFarmsUp,
  "solar-for-sweet-shops-up": SolarForSweetShopsUp,
  "solar-for-pharmacies-medical-stores-up": SolarForPharmaciesMedicalStoresUp,
  "solar-monsoon-performance-up": SolarMonsoonPerformanceUp,
  "solar-for-printing-presses-up": SolarForPrintingPressesUp,
  "solar-for-brick-kilns-up": SolarForBrickKilnsUp,
  "solar-for-oil-mills-up": SolarForOilMillsUp,
  "solar-for-gaushala-cattle-shed-up": SolarForGaushalaUp,
  "solar-for-beauty-salons-parlours-up": SolarForBeautySaloursParloursUp,
  "solar-fog-season-performance-up": SolarFogSeasonPerformanceUp,
  "solar-new-home-construction-up": SolarNewHomeConstructionUp,
  "solar-roof-structural-load-india": SolarRoofStructuralLoadIndia,
  "solar-for-dhabas-roadside-up": SolarForDhabasRoadsideUp,
  "solar-for-sugarcane-mills-up": SolarForSugarcaneMillsUp,
  "solar-for-plastic-factories-up": SolarForPlasticFactoriesUp,
  "solar-for-food-processing-units-up": SolarForFoodProcessingUnitsUp,
  "solar-for-leather-industry-kanpur-up": SolarForLeatherIndustryKanpurUp,
  "solar-for-hosiery-garment-units-up": SolarForHosieryGarmentUnitsUp,
  "solar-for-footwear-factories-agra-up": SolarForFootwearFactoriesAgraUp,
  "solar-for-steel-fabrication-up": SolarForSteelFabricationUp,
  "solar-for-chikankari-embroidery-units-up": SolarForChikankariEmbroideryUnitsUp,
  "solar-for-diagnostic-labs-up": SolarForDiagnosticLabsUp,
  "solar-for-supermarkets-hypermarkets-up-2026": SolarForSupermarketsHypermarketsUp2026,
  "solar-for-cable-wire-manufacturers-up": SolarForCableWireManufacturersUp,
  "solar-for-bakeries-up": SolarForBakeriesUp,
  "solar-for-csc-cyber-cafes-up": SolarForCscCyberCafesUp,
  "solar-for-bank-branches-atm-up": SolarForBankBranchesAtmUp,
  "solar-for-dry-cleaners-laundries-up": SolarForDryCleanersLaundriesUp,
  "solar-for-tailoring-boutiques-up": SolarForTailoringBoutiquesUp,
};

function truncate(text: string, max = 160) {
  if (text.length <= max) return text;
  return text.slice(0, max - 1).trimEnd() + "…";
}

export async function generateMetadata(
  props: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await props.params;
  const blog = blogData.find((b) => b.slug === slug);

  if (!blog) {
    return { title: "Blog post not found" };
  }

  const description = truncate(blog.paragraph);
  const canonicalPath = `/blog-details/${blog.slug}`;

  return {
    title: blog.title,
    description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: "article",
      url: canonicalPath,
      title: blog.title,
      description,
      images: blog.image
        ? [{ url: blog.image, alt: blog.title }]
        : undefined,
    },
  };
}

export default async function BlogDetailsPage(
  props: { params: Promise<{ slug: string }> }
) {
  const { slug } = await props.params;
  const blog = blogData.find((b) => b.slug === slug);

  if (!blog) notFound();

  const BlogContent = blogContentComponents[slug];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: truncate(blog.paragraph),
    image: blog.image
      ? `https://www.sunwize.co.in${blog.image}`
      : undefined,
    author: { "@type": "Person", name: blog.author.name },
    publisher: {
      "@type": "Organization",
      name: "Sunwize Energy Systems",
      legalName: "Sunwize Energy Systems Pvt. Ltd.",
      logo: {
        "@type": "ImageObject",
        url: "https://www.sunwize.co.in/favicon.ico",
      },
    },
    datePublished: blog.publishDate,
    mainEntityOfPage: `https://www.sunwize.co.in/blog-details/${blog.slug}`,
  };

  return (
    <section className="pt-[150px] pb-[120px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <div className="container">
        <div className="-mx-4 flex flex-wrap justify-center">
          <div className="w-full px-4 lg:w-8/12">
            <h1 className="mb-8 text-3xl leading-tight font-bold text-black sm:text-4xl sm:leading-tight dark:text-white">
              {blog.title}
            </h1>

            <div className="border-body-color/10 mb-10 flex flex-wrap items-center justify-between border-b pb-4 dark:border-white/10">
              <div className="flex flex-wrap items-center">
                <div className="mr-10 mb-5 flex items-center">
                  <div className="relative h-10 w-10 overflow-hidden rounded-full">
                    <Image
                      src={blog.author.image}
                      alt={blog.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="ml-4">
                    <p className="text-body-color mb-1 text-base font-medium">
                      By <span>{blog.author.name}</span>
                    </p>
                    <p className="text-body-color text-sm">{blog.author.designation}</p>
                  </div>
                </div>

                <div className="mb-5 flex items-center space-x-5 text-body-color text-base font-medium">
                  <p className="flex items-center">
                    <span className="mr-3">
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 15 15"
                        fill="currentColor"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <circle cx="7.5" cy="7.5" r="7.5" />
                      </svg>
                    </span>
                    {blog.publishDate}
                  </p>
                  {/* You can add more meta info here like reading time, comments count if available */}
                </div>
              </div>

              <div className="mb-5">
                {blog.tags.length > 0 && (
                  <TagButton text={blog.tags[0]} />
                )}
              </div>
            </div>

            <div className="mb-10 w-full overflow-hidden rounded-sm">
              <div className="relative aspect-[97/60] w-full sm:aspect-[97/44]">
                {blog.image && blog.image.trim() ? (
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    className="object-cover object-center rounded"
                  />
                ) : (
                  <BlogCover
                    title={blog.title}
                    tag={blog.tags?.[0]}
                    slug={blog.slug}
                    className="absolute inset-0 h-full w-full rounded object-cover object-center"
                  />
                )}
              </div>
            </div>

            <article className="blogContent">
              {BlogContent ? <BlogContent /> : <p>Content not available.</p>}
            </article>

            <div className="items-center justify-between sm:flex mt-10">
              <div className="mb-5">
                <h4 className="text-body-color mb-3 text-sm font-medium">
                  Popular Tags :
                </h4>
                <div className="flex flex-wrap gap-2">
                  {blog.tags.map((tag) => (
                    <TagButton key={tag} text={tag} />
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <h5 className="text-body-color mb-3 text-sm font-medium sm:text-right">
                  Share this post :
                </h5>
                <div className="flex items-center sm:justify-end">
                  <SharePost />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

