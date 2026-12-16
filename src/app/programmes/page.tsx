import { InformationPage } from "@/components/pages/information-page";
import { informationPages } from "@/data/pages";

export default function ProgrammesPage() {
  return <InformationPage page={informationPages["programmes"]} />;
}
