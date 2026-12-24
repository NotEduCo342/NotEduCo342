import { preload } from "react-dom";
import { PortfolioExperience } from "@/components/PortfolioExperience";

export default function HomePage() {
  preload("/mark.webp", { as: "image", type: "image/webp" });
  return <PortfolioExperience />;
}
