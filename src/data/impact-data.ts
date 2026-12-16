
import {
  Users,
  MapPinned,
  Handshake,
  GraduationCap,
} from "lucide-react";

export const impactData = {
  heading: "Our Impact",
  subtitle:
    "Making a measurable difference in the lives of vulnerable people and communities.",

  statistics: [
    {
      id: "households",
      value: "10,000+",
      label: "Households supported",
      description: "Through humanitarian and community interventions.",
      icon: Users,
    },
    {
      id: "communities",
      value: "20+",
      label: "Communities served",
      description: "Across vulnerable communities in Northeast Nigeria.",
      icon: MapPinned,
    },
    {
      id: "partners",
      value: "3+",
      label: "International partners",
      description: "Working together to deliver sustainable solutions.",
      icon: Handshake,
    },
    {
      id: "trained",
      value: "300+",
      label: "People trained",
      description: "Equipped with skills and opportunities for growth.",
      icon: GraduationCap,
    },
  ],

  backgroundImage: "/images/impact-banner.png",

  imageAlt: "AISVIP humanitarian community intervention",
};
