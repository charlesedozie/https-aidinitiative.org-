import { InformationPage } from "@/components/pages/information-page";
import { informationPages } from "@/data/pages";

export default function ProjectsPage() {
  return <InformationPage page={informationPages["projects"]} />;
}
