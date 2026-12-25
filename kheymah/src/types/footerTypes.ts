export interface FooterApiResponseSetting {
  result: {
    info_tel: string;
    info_province_id: string;
    info_icon: string;
    site_name: string;
    info_address: string;
    info_email: string;
    info_fax: string;
    info_logo: string;
    info_footer_text: string;
    info_postal_code: string;
  };
}

export interface LinkApiResponse {
  result: Array<{
    id: number;
    title: string;
    lang: string;
    link: string;
    ordering: number;
    link_group_id: string;
    created_at: string;
    updated_at: string;
  }>;
}

export interface AboutUsApiResponse {
  about: {
    full_description: string;
    short_description: string;
  };
}

export interface FooterData {
  result: {
    info_tel: string;
    info_province_id: string;
    info_icon: string;
    site_name: string;
    info_address: string;
    info_email: string;
    info_fax: string;
    info_postal_code: string;
    info_logo: string;
    info_footer_text: string;
  };
}

export interface LinkData {
  result: Array<{
    id: number;
    title: string;
    lang: string;
    link: string;
    ordering: number;
    link_group_id: string;
    created_at: string;
    updated_at: string;
  }>;
}

export interface AboutData {
  about: {
    full_description: string;
    short_description: string;
  };
}

export interface FooterProps {
  initialSettings: FooterData | undefined;
  initialLinks: LinkData | undefined;
  initialAbout: AboutData | undefined;
}
