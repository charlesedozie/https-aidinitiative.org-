import { InformationPage } from "@/components/pages/information-page";
import { informationPages } from "@/data/pages";

export default function ContactPage() {
  return <InformationPage page={informationPages["contact"]} />;
}
