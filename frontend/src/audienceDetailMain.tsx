import { createRoot } from "react-dom/client";
import AudienceDetailPage from "./pages/AudienceDetailPage";
import { audienceDetails } from "./data/audienceDetails";
import "./index.css";

const detail = audienceDetails.find(
  (page) => page.slug === document.body.dataset.audience,
);

if (!detail) {
  throw new Error("The requested audience detail page is not configured.");
}

createRoot(document.getElementById("root")!).render(
  <AudienceDetailPage detail={detail} />,
);
