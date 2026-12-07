import ControlShowSection from "./_sections/control-show-section";
import HeroSection from "./_sections/hero-section";
import TimelineSection from "./_sections/timeline-section";
import WhySection from "./_sections/why-section";

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <WhySection />
            <ControlShowSection />
            <TimelineSection />
        </>
    );
}