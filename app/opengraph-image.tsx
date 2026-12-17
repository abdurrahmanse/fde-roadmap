import { renderSocialCard, socialCardSize } from "@/shared/seo/social-card";

export const alt = "FDE Roadmap — From Junior Developer to Forward Deployed Engineer";
export const size = socialCardSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderSocialCard();
}
