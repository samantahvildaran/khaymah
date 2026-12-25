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
          داده‌ای برای منو موجود نیست.
        </div>
      );
    }

    return <Header initialSettings={settings} initialMenus={menus} />;
  } catch (err) {
    console.error("Error fetching header data in ServerHeader:", err);
    return (
      <div className="p-4 text-red-500 text-center">
        بارگذاری هدر ناموفق بود. لطفاً دوباره تلاش کنید.
      </div>
    );
  }
};

export default ServerHeader;
