// config/navigation.ts — Centralized navigation configuration

export interface NavItem {
    label: string;
    href: string;
    external?: boolean;
}

export interface FooterColumn {
    title: string;
    links: NavItem[];
}

export const mainNav: NavItem[] = [
    { label: "Product", href: "/#features" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
];

export const footerColumns: FooterColumn[] = [
    {
        title: "Product",
        links: [
            { label: "Brand Diagnostic", href: "/#diagnostic" },
            { label: "Color & Shape Lab", href: "/#visual-lab" },
            { label: "Messaging Engine", href: "/#messaging" },
            { label: "Pricing Psychology", href: "/#pricing-lab" },
            { label: "Experiments", href: "/#experiments" },
        ],
    },
    {
        title: "Resources",
        links: [
            { label: "Blog", href: "/blog" },
            { label: "FAQ", href: "/faq" },
            { label: "Documentation", href: "/docs" },
        ],
    },
    {
        title: "Company",
        links: [
            { label: "About", href: "/about" },
            { label: "Careers", href: "/careers" },
            { label: "Contact", href: "/contact" },
        ],
    },
    {
        title: "Legal",
        links: [
            { label: "Privacy Policy", href: "/legal/privacy" },
            { label: "Terms of Service", href: "/legal/terms" },
        ],
    },
];
