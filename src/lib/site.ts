export const siteConfig = {
  name: "Axulo Technologies",
  description:
    "Axulo Technologies is a South African ICT company developing software, integrating digital systems and building technology solutions for organisations across mining, aviation, infrastructure and other industries.",
  email: "Axulotech@outlook.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://axulo-landing.vercel.app",
  ogImage:
    process.env.NEXT_PUBLIC_OG_IMAGE_URL ??
    "https://axulo-landing.vercel.app/og-image.jpg",
  xHandle: "@axulo_tech",
};

export const analyticsConfig = {
  gaId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  hotjarId: process.env.NEXT_PUBLIC_HOTJAR_ID,
  hotjarVersion: process.env.NEXT_PUBLIC_HOTJAR_VERSION ?? "6",
};
