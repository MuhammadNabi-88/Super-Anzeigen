import { useRouter } from "../router";
import { useAuth } from "../context/AuthContext";
import { usePageTitle } from "../hooks/usePageTitle";
import AboutHero from "../components/about/AboutHero";
import StepsSection from "../components/about/StepsSection";
import FormDemo from "../components/about/FormDemo";
import ExampleSection from "../components/about/ExampleSection";
import FaqSection from "../components/about/FaqSection";
import FactsSection from "../components/about/FactsSection";
import TechSection from "../components/about/TechSection";
import AboutCta from "../components/about/AboutCta";
import "../components/about/about.css";

export default function AboutPage() {
  const { navigate } = useRouter();
  const { user } = useAuth();
  usePageTitle("So funktioniert’s");
  return (
    <div className="about">
      <AboutHero
        onBrowse={() => navigate("/s")}
        onCreate={() => navigate("/inserieren")}
      />
      <StepsSection />
      <FormDemo />
      <ExampleSection />
      <FaqSection />
      <FactsSection />
      <TechSection />
      <AboutCta
        user={user}
        onBrowse={() => navigate("/s")}
        onCreate={() => navigate("/inserieren")}
        onRegister={() =>
          navigate("/anmelden?tab=register&weiter=%2Finserieren")
        }
      />
    </div>
  );
}
