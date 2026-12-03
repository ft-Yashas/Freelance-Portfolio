/* Target search phrases per page. Used for <meta name="keywords"> and the "Areas we serve" line on each page.
   `near` completes the sentence "Looking for <near> near you?". Keep lists short and honest: one page, one topic. */

export const LOCALITIES = [
  "JP Nagar", "Jayanagar", "BTM Layout", "Banashankari", "Basavanagudi", "HSR Layout", "Koramangala",
  "Bannerghatta Road", "Electronic City", "Indiranagar", "Whitefield", "Rajarajeshwari Nagar", "Marathahalli", "Sarjapur Road",
];

export const KEYWORDS = {
  "/": {
    kw: ["web development company in Bangalore", "website design Bangalore", "software development company Bangalore",
      "app development company Bangalore", "SEO agency Bangalore", "AEO GEO agency India", "digital agency JP Nagar"],
  },
  "/work": { kw: ["web design portfolio Bangalore", "software development case studies", "website examples India"] },
  "/about": { kw: ["Decypher Lab", "web and software studio Bangalore", "digital agency JP Nagar"] },
  "/services": { kw: ["web development services Bangalore", "software development services", "SEO services Bangalore", "app development services"] },
  "/industries": { kw: ["website for small business Bangalore", "industry websites", "local business website design"] },
  "/case-studies": { kw: ["software case studies India", "SaaS case study", "ERP case study", "web development case studies"] },
  "/guides": { kw: ["website cost Bangalore", "app development cost India", "how to rank on ChatGPT"] },

  "/services/website-development": { near: "website developers", kw: ["website development company in Bangalore", "website designer Bangalore", "business website design", "website developer JP Nagar", "web design company Bangalore"] },
  "/services/custom-software": { near: "custom software developers", kw: ["custom software development Bangalore", "SaaS development company", "ERP development Bangalore", "software company JP Nagar"] },
  "/services/mobile-app-development": { near: "app developers", kw: ["app development company in Bangalore", "Android app development Bangalore", "mobile app developers Bangalore", "web app development"] },
  "/services/ai-automation": { near: "AI automation experts", kw: ["AI automation for small business", "business process automation India", "WhatsApp automation", "AI agency Bangalore"] },
  "/services/seo-aeo-geo": { near: "an SEO agency", kw: ["SEO agency in Bangalore", "local SEO Bangalore", "AEO services", "GEO generative engine optimization", "rank on ChatGPT", "AI search optimization India"] },
  "/services/website-redesign": { near: "website redesign experts", kw: ["website redesign Bangalore", "website speed optimization", "Core Web Vitals fix", "website revamp"] },

  "/websites-for/cafes-restaurants": { near: "a cafe website designer", kw: ["cafe website design Bangalore", "restaurant website design", "online ordering website for restaurant", "table booking website", "restaurant website without Zomato commission"] },
  "/websites-for/gyms-fitness-studios": { near: "a gym website designer", kw: ["gym website design Bangalore", "fitness studio website", "gym membership app", "yoga studio website", "free trial booking website"] },
  "/websites-for/salons-makeup-artists": { near: "a salon website designer", kw: ["salon website design Bangalore", "makeup artist website", "bridal makeup portfolio website", "salon booking website", "spa website design"] },
  "/websites-for/dietitians-health-coaches": { near: "a website designer for dietitians", kw: ["dietitian website design", "nutritionist website", "health coach website", "online consultation booking website", "wellness coach website India"] },
  "/websites-for/coaching-centres": { near: "a coaching centre website designer", kw: ["coaching centre website design Bangalore", "institute website design", "NEET coaching website", "tuition centre website", "admission website for institute"] },
  "/websites-for/clinics-doctors": { near: "a clinic website designer", kw: ["clinic website design Bangalore", "doctor website design", "dental clinic website", "hospital website design", "online appointment booking website"] },

  "/services/coaching-institute-management-software": { near: "institute ERP developers", kw: ["coaching institute management software", "school ERP software Bangalore", "fee management software", "student management system", "institute ERP India"] },
  "/services/saas-mvp-development": { near: "SaaS developers", kw: ["SaaS development company Bangalore", "MVP development for startups", "multi-tenant SaaS development", "startup app development India"] },
  "/services/ai-computer-vision-development": { near: "AI developers", kw: ["computer vision development company", "face recognition app development", "AI development company Bangalore", "AWS Rekognition developers"] },

  "/case-studies/kalpion": { kw: ["Kalpion", "employee ideation software", "multi-tenant SaaS case study", "AI idea scoring"] },
  "/case-studies/vantage-erp": { kw: ["Vantage ERP", "institute ERP case study", "custom ERP for training institute", "fee management system"] },
  "/case-studies/ifqm-moments": { kw: ["IFQM Moments", "face recognition event photos", "selfie photo finder", "AWS Rekognition case study"] },
  "/case-studies/scholarsedge-academy": { kw: ["Scholar'sEdge Academy", "institute website case study", "education SEO case study", "JP Nagar training institute"] },

  "/guides/app-development-cost-india": { kw: ["app development cost in India", "cost to build an app India 2026", "mobile app cost Bangalore", "software development cost India"] },
  "/guides/website-cost-bangalore": { kw: ["website cost in Bangalore", "website design price Bangalore", "how much does a website cost India", "business website cost 2026"] },
  "/guides/coaching-institute-erp-features": { kw: ["coaching institute ERP features", "school ERP modules", "fee management software features", "institute management system checklist"] },
  "/guides/cafe-website-vs-zomato-swiggy": { kw: ["does a cafe need a website", "restaurant website vs Zomato", "direct online ordering for restaurants", "avoid Zomato commission"] },
  "/guides/how-to-choose-web-development-company-bangalore": { kw: ["how to choose a web development company", "best web development company Bangalore", "website developer checklist", "hire web designer Bangalore"] },
  "/web-design-jp-nagar-jayanagar": { near: "a website designer", kw: ["website design JP Nagar", "web designer Jayanagar", "web development company JP Nagar", "website designer South Bangalore", "SEO JP Nagar"] },
  "/blog": { kw: ["Decypher Lab blog", "local SEO guides India", "business website guides"] },
  "/blog/google-business-profile-checklist-bengaluru": { kw: ["Google Business Profile checklist", "Google Business Profile optimization Bangalore", "how to rank on Google Maps Bangalore", "GBP suspension reasons", "get more Google reviews"] },
  "/blog/how-to-increase-admissions-coaching-institute": { kw: ["how to increase admissions in coaching institute", "coaching institute marketing ideas", "coaching centre admissions", "CCPA coaching advertisement guidelines", "NEET coaching marketing"] },
  "/blog/gym-management-app-features": { kw: ["gym management app features", "gym member app", "gym software India", "gym app development", "UPI AutoPay gym membership"] },
  "/contact": { kw: ["contact Decypher Lab", "web development company Bengaluru contact"] },
  "/guides/get-recommended-by-chatgpt": { kw: ["how to get recommended by ChatGPT", "rank on ChatGPT", "GEO generative engine optimization", "AI search visibility", "appear in Google AI Overviews"] },
};
