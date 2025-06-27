import ResumeButton from "./common/ResumeButton";
import "./styles/globals.css";
import { Mona_Sans } from "next/font/google";

const monaSans = Mona_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

const ogImageUrl =
  "https://readmecodegen.vercel.app/api/og-generator?title=Sonu+Portfolio&subtitle=Frontend+web+developer&author=sonu&logoUrl=https%3A%2F%2Fsonu-portfolio-webdev.vercel.app%2Flogoicon.png&template=corporateGradient&format=png";

export const metadata = {
  title: "Sonu Kumar - Web Developer | Portfolio",
  description:
    "Front-End Developer specializing in React.js, Next.js, and Tailwind CSS. Passionate about building modern, responsive, and high-performance web applications. Open to job opportunities in front-end development.",
  keywords:
    "Front-End Developer, React Developer, Next.js Developer, Tailwind CSS, JavaScript Developer, Web Developer, UI Developer, Modern Web Design, Responsive Design, Frontend Engineer, Hire Front-End Developer",
  authors: [
    { name: "sonu Name", url: "https://sonu-portfolio-webdev.vercel.app/" },
  ],
  robots: "index, follow",
  alternates: {
    canonical: "https://sonu-portfolio-webdev.vercel.app/",
  },
  icons: {
    icon: "/logoicon.png",
  },
  other: {
    "google-site-verification": "vkQzM28LhTGJ-Vjxn2O87-NRM254jzK0EEtV41ljVHw",
  },

  openGraph: {
    title: "Sonu Kumar - Web Developer Portfolio",
    description:
      "Explore my web development projects, skills, and contact details. Open for job opportunities in front-end and full-stack development.",
    url: "https://sonu-portfolio-webdev.vercel.app/",
    siteName: "Your Portfolio",
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "Sonu Kumar - Web Developer Portfolio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sonu Kumar - Web Developer Portfolio",
    description:
      "Frontend Developer skilled in Next.js, React, and Tailwind CSS. Available for job opportunities.",
    images: [ogImageUrl],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ResumeButton></ResumeButton>
        {children}
      </body>
    </html>
  );
}
