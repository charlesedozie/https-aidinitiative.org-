import { InformationPage } from "@/components/pages/information-page";
import { informationPages } from "@/data/pages";

export default function StoriesPage() {
  return <InformationPage page={informationPages["stories"]} />;
}
