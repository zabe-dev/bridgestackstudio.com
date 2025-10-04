import { PricingPlanCardContent, PricingPlanFeatureContent } from "@/types";

export const basicPlanFeatures: PricingPlanFeatureContent[] = [
	{
		icon: "check",
		title: "Design & Development",
		details: [
			"Fully customized website design tailored to your brand identity.",
			"Responsive layouts optimized for mobile, tablet, and desktop devices.",
			"User-friendly navigation with SEO-ready structure to boost online visibility.",
			"Includes up to 5 pages, with one-time payment of $75 per additional page.",
		],
	},
	{
		icon: "check",
		title: "Shared Web Hosting",
		details: [
			"Secure, high-performance hosting to ensure fast page load times.",
			"Fully managed with automatic backups and no setup required.",
		],
	},
	{
		icon: "check",
		title: "Free Domain & Email",
		details: [
			"Domain registration and setup included.",
			"Professional email addresses using your domain (e.g., contact@yourbusiness.com).",
		],
	},
	{
		icon: "x",
		title: "24/7 Support",
		details: ["Round-the-clock assistance for technical issues or questions."],
	},
	{
		icon: "x",
		title: "Unlimited Revisions",
		details: ["Make unlimited changes to content, layout, or design."],
	},
	{
		icon: "x",
		title: "Lifetime Updates",
		details: [
			"Continuous feature and security updates included.",
			"Keeps your website modern and fully functional with no extra fees.",
		],
	},
];

export const monthlyPlanFeatures: PricingPlanFeatureContent[] = basicPlanFeatures.map(
	(feature) => ({
		...feature,
		icon: "check",
	})
);

export const enterprisePlanFeatures: PricingPlanFeatureContent[] = [
	{
		icon: "check",
		title: "Custom Web Applications",
		details: [
			"Complex, scalable web applications designed to handle large datasets.",
			"Secure database integration and data processing workflows.",
			"Custom dashboards and reporting tailored to your business needs.",
		],
	},
	{
		icon: "check",
		title: "Mobile App Development",
		details: [
			"Native or cross-platform mobile apps for iOS and Android.",
			"Seamless integration with your existing systems and APIs.",
		],
	},
	{
		icon: "check",
		title: "CMS & Ecommerce Solutions",
		details: [
			"Powerful content management systems (WordPress, headless CMS, custom builds).",
			"Full ecommerce setup: product catalogs, checkout, and payment gateway integration.",
			"Optimized for scalability and high traffic performance.",
		],
	},
	{
		icon: "check",
		title: "Advanced Hosting & Infrastructure",
		details: [
			"Cloud architecture built for high availability and security.",
			"Load balancing, auto-scaling, and continuous monitoring.",
		],
	},
	{
		icon: "check",
		title: "Priority Support & Maintenance",
		details: [
			"Dedicated account manager and premium support response times.",
			"Continuous feature updates, bug fixes, and performance improvements.",
		],
	},
];

export const pricingPlanCardContent: PricingPlanCardContent[] = [
	{
		title: "LUMP SUM",
		description: "Single payment package, with limited support and updates.",
		price: "$3,500",
		subPrice: "+$25/month hosting",
		features: basicPlanFeatures,
	},
	{
		isPopular: true,
		title: "MONTHLY",
		description: "Flexible monthly subscription with ongoing updates and support.",
		price: "$175/mo",
		subPrice: "*one year contract",
		features: monthlyPlanFeatures,
	},
	{
		title: "CUSTOM",
		description: "Tailored solutions for large businesses with premium support.",
		price: "$8,000",
		subPrice: "*starting price",
		features: enterprisePlanFeatures,
	},
];
