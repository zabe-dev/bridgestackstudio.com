import {
	IconBolt,
	IconBrandFramerMotion,
	IconBrandNextjs,
	IconBrandReact,
	IconBrandTailwind,
	IconDeviceMobile,
	IconPalette,
	IconSearch,
	IconShield,
	IconTools,
} from "@tabler/icons-react";
import { ServiceCardContent, ServiceTechnologyLink } from "@/types";

export const servicesCards: ServiceCardContent[] = [
	{
		title: "Custom Coded",
		description:
			"We create websites that reflect your brand identity and engage your audience. Every design is unique and tailored to your business goals.",
		Icon: IconPalette,
	},
	{
		title: "Responsive Design",
		description:
			"Your website will look and perform flawlessly on all devices, from desktops to smartphones. We prioritize a smooth experience for every visitor.",
		Icon: IconDeviceMobile,
	},
	{
		title: "100% Page Speed",
		description:
			"Our sites are optimized for speed, reliability, and seamless navigation. Fast-loading websites keep users engaged and reduce bounce rates.",
		Icon: IconBolt,
	},
	{
		title: "SEO & Digital Marketing",
		description:
			"We implement clear, effective SEO strategies to improve your search rankings. Our approach drives traffic and helps grow your online presence.",
		Icon: IconSearch,
	},
	{
		title: "Unmatched Support",
		description:
			"We provide reliable support  to keep your website secure, updated, and performing at its best. You'll have peace of mind knowing help is always available.",
		Icon: IconTools,
	},
	{
		title: "Money-back Guarantee",
		description:
			"If our design doesn't meet your expectations, you'll receive a full refund and the contract will be canceled. We proudly stand behind the quality of our work.",
		Icon: IconShield,
	},
];

export const servicesTechnologyIcons: ServiceTechnologyLink[] = [
	{
		Icon: IconBrandReact,
		label: "ReactJS",
		url: "https://react.dev/",
	},
	{
		Icon: IconBrandNextjs,
		label: "NextJS",
		url: "https://nextjs.org/",
	},
	{
		Icon: IconBrandTailwind,
		label: "TailwindCSS",
		url: "https://tailwindcss.com/",
	},
	{
		Icon: IconBrandFramerMotion,
		label: "Motion",
		url: "https://motion.dev/",
	},
];
