import { InformationPage } from "@/components/pages/information-page";
import { informationPages } from "@/data/pages";

export default function AboutPage() {
  return <InformationPage page={informationPages["about"]} />;
}
