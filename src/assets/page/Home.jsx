import Hero from "../Components/Homepage/Hero";
import HeroBottom from "../Components/Homepage/herobottom";
import HeroSlider from "../Components/Homepage/HeroSlider";
import CommunityTrips from "../Components/Homepage/CommunityTrips";
import IndiaTrips from  "../Components/Homepage/IndiaTrips";
import WanderOn from "../Components/Homepage/WanderOn";
import JourneyInFrames from "../Components/Homepage/JourneyInFrames";
import Testimonials from "../Components/Homepage/Testimonials";
import TravelPackages from "../Components/Homepage/TravelPackages";
import Contact from "../Components/Homepage/Contact";



export default function Home(){
    return(
        <>
      <Hero />
      <HeroBottom />
      <HeroSlider />
      <CommunityTrips />
      < IndiaTrips />
      <WanderOn />
      <JourneyInFrames />
      <Testimonials />
      <TravelPackages />
      <Contact />
      
      
        </ >
    )
}