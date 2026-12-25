// components/ServerFooter.tsx
import {
  fetchFooterData,
  fetchFooterLinks,
  fetchAboutUs,
} from "@/libs/api/dataFetcher";
import Footer from "./Footer";

const ServerFooter = async () => {
  try {
    const [settings, links, about] = await Promise.all([
      fetchFooterData(),
      fetchFooterLinks(),
      fetchAboutUs(),
    ]);

    if (!settings?.result) {
      console.warn("No settings data available for footer.");
    }
    if (!links?.result) {
      console.warn("No links data available for footer.");
    }
    if (!about?.about) {
      console.warn("No about us data available for footer.");
    }

    return (
      <Footer
        initialSettings={settings}
        initialLinks={links}
        initialAbout={about}
      />
    );
  } catch (err) {
    console.error("Error fetching footer data in ServerFooter:", err);
    return (
      <div className="p-4 text-red-500 text-center">
        Failed to load footer data. Please try again later.
      </div>
    );
  }
};

export default ServerFooter;
