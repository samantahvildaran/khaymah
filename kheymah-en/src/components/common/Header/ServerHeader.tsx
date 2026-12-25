import { fetchSettings, fetchMenus } from "@/libs/api/dataFetcher";
import Header from "./Header";

const ServerHeader = async () => {
  try {
    const [settings, menus] = await Promise.all([
      fetchSettings(),
      fetchMenus(),
    ]);

    if (!menus?.result?.data || !Array.isArray(menus.result.data)) {
      return (
        <div className="p-4 text-red-500 text-center">
          No menu data available.
        </div>
      );
    }

    return <Header initialSettings={settings} initialMenus={menus} />;
  } catch (err) {
    console.error("Error fetching header data in ServerHeader:", err);
    return (
      <div className="p-4 text-red-500 text-center">
        Failed to load header data. Please try again later.
      </div>
    );
  }
};

export default ServerHeader;
