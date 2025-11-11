

//import { getStrapiData } from "@/lib/strapi";
import { HeroSection } from "@/components/hero-section";
import { getHomePage } from "@/lib/strapi";

export async function generateMetadata() {
  const strapiData = await getHomePage()// 1

  return{
    title: strapiData?.title ,
    description: strapiData?.description,
  }
  
  
}

export default async function Home() {

  const strapiData = await getHomePage(); // 2
  //const strapiData = await getStrapiData('/api/home-page');

  console.log("Strapi Data:", strapiData);
  const [heroSection] = strapiData?.sections || [];

  //const { title, description } = strapiData

  return (
    <main className="container mx-auto py-6">

        <HeroSection data={heroSection} />

    </main>
  );
}
