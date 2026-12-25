import { CartItem } from "./product";

export type MenuItem = {
  id: number;
  title: string;
  link: string | null;
  type: string;
  static_type: string | null;
  children_menus: MenuItem[];
  menus: MenuItem[];
};
export interface SettingsResult {
  info_footer_text: string;
  app_debug_mode: string;
  site_name: string;
  info_app_link: string;
  info_tel: string;
  info_fax: string;
  info_postal_code: string;
  info_province_id: string;
  info_tags: string | null;
  product_default_tags: string | null;
  info_short_description: string | null;
  info_enamad: string | null;
  info_samandehi: string | null;
  info_address: string;
  info_scripts: string | null;
  info_header_codes: string | null;
  info_email: string;
  admin_route_prefix: string;
  multi_language_enabled: string;
  reserve_orders_enabled: string;
  reserve_orders_page_link: string | null;
  site_rules_page_link: string | null;
  orders_cancel_time: string;
  info_Longitude: string;
  info_latitude: string;
  info_city_id: string;
  info_map_type: string;
  info_logo: string;
  info_icon: string;
  _method: string;
  enable_help_videos: string;
  sms_panel_provider: string;
  admin_mobile_number: string;
  SMS_PANEL_USERNAME: string;
  SMS_PANEL_PASSWORD: string;
  SMS_PANEL_FROM: string;
  user_verify_pattern_code: string;
  KAVENEGAR_PANEL_APIKEY: string | null;
  user_verify_pattern_code_kavenegar: string | null;
  MELIPAYAMAK_PANEL_USERNAME: string | null;
  MELIPAYAMAK_PANEL_PASSWORD: string | null;
  user_verify_pattern_code_melipayamak: string | null;
  IDEHPARDAZAN_PANEL_APIKEY: string | null;
  IDEHPARDAZAN_PANEL_SECRET_KEY: string | null;
  user_verify_pattern_code_idehpardazan: string | null;
  sms_on_user_register: string;
  sms_to_verify_user: string;
  forgot_password_link: string;
  sms_on_order_paid: string;
  login_with_code: string;
  order_paid: number;
  info_team_count: string;
  info_workspace: string;
  info_work_experience: string;
  info_about_us: string | null;
}
export interface ApiResponseSetting {
  success: boolean;
  message: string | null;
  result: SettingsResult;
}
export interface User {
  id: number;
  first_name: string | number;
  last_name: string | number;
  username: string;
  email: string;
  profile_photo_url: string;
  created_at: string;
  force_to_password_change: string;
  address: {
    id: string;
    province_id: string;
    city_id: string;
    province: { id: string; name: string };
    city: { id: string; name: string };
    postal_code: string;
    address: string;
    is_default: boolean;
  };
  cart: {
    products: CartItem[];
  };
}
