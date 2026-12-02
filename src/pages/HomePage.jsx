import { usePageTitle } from "../hooks/usePageTitle";
import HomeHero from "../components/home/HomeHero";
import CategoryTiles from "../components/home/CategoryTiles";
import TopListings from "../components/home/TopListings";
import LatestListings from "../components/home/LatestListings";
import TrustStrip from "../components/home/TrustStrip";
import SellCta from "../components/home/SellCta";

export default function HomePage() {
  usePageTitle();
  return (
    <>
      <HomeHero />
      <CategoryTiles />
      <TopListings />
      <LatestListings />
      <TrustStrip />
      <SellCta />
    </>
  );
}
