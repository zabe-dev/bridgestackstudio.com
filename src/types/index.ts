import { ForwardRefExoticComponent, RefAttributes } from "react";
import { Icon, IconProps } from "@tabler/icons-react";

export type IconType = ForwardRefExoticComponent<IconProps & RefAttributes<Icon>>;

export interface ServiceCardContent {
	title: string;
	description: string;
	Icon: IconType;
}

export interface ServiceTechnologyLink {
	Icon: IconType;
	label: string;
	url: string;
}

export interface PricingPlanFeatureContent {
	icon: "check" | "x";
	title: string;
	details: string[];
}

export interface PricingPlanCardContent {
	title: string;
	description: string;
	price: string;
	subPrice: string;
	features: PricingPlanFeatureContent[];
	isPopular?: boolean;
}

export interface FaqContent {
	question: string;
	answer: string;
}

export interface ContactCardContent {
	title: string;
	description: string;
	value: string;
	headerIcon: IconType;
	linkIcon: IconType;
	linkPrefix: "mailto:" | "tel:";
}
