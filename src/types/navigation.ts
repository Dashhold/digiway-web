export interface MenuItem {
  icon: any;
  title: string;
  description: string;
  href: string;
}

export interface NavCategory {
  label: string;
  hasMegaMenu?: boolean;
  hasDropdown?: boolean;
  hasPartnershipsDropdown?: boolean;
  items?: MenuItem[];
  href?: string;
}

export interface MegaMenuColumn {
  title: string;
  items: MenuItem[];
  ctaText: string;
  ctaHref: string;
}