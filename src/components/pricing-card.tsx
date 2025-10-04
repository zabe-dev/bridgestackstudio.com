import Link from "next/link";
import { IconCheck, IconPhone, IconX } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function PricingCard({
	isPopular,
	title,
	description,
	price,
	subPrice,
	cta,
	features,
}: {
	isPopular?: boolean;
	title: string;
	description: string;
	price: string;
	subPrice: string;
	cta: { href: string; text: string };
	features: {
		icon: "check" | "x";
		title: string;
		details: string[];
	}[];
}) {
	return (
		<div
			className={cn(
				"relative flex cursor-default flex-col gap-4 rounded-2xl border px-6 pt-12 transition-transform duration-500 lg:px-10 lg:hover:-translate-y-8",
				isPopular && "my-8 lg:my-0"
			)}
			style={{ animation: isPopular ? "borderPulse 2s infinite" : "none" }}
		>
			<p className="flex w-full items-center justify-between">
				<span className="mr-8 text-xl font-bold lg:text-2xl">{title}</span>
				{isPopular && (
					<span className="bg-primary text-background absolute -top-4 left-1/2 -translate-x-1/2 rounded-lg px-2.5 py-2 text-xs font-medium uppercase">
						Most Popular Choice
					</span>
				)}
			</p>
			<p className="text-foreground/95 leading-6 font-light lg:leading-7">{description}</p>

			<p className="my-8 text-4xl leading-5 font-bold lg:text-5xl">
				{price} <span className="text-xs font-light">{subPrice}</span>
			</p>

			<Button
				asChild
				size="lg"
				className={cn(
					"hover:bg-background/10 flex items-center gap-2 rounded-xl border-2 px-4 py-6 font-medium lg:gap-4 lg:px-6 lg:py-8 lg:text-lg",
					isPopular ? "text-primary" : "text-foreground/90"
				)}
				variant="outline"
			>
				<Link href={cta.href}>
					<IconPhone /> {cta.text}
				</Link>
			</Button>

			<div className="flex flex-col gap-3.5 py-12">
				{features.map((feature, i) => {
					const Icon = feature.icon === "check" ? IconCheck : IconX;
					return (
						<ul key={i}>
							<li className="flex flex-col gap-2">
								<div className="flex items-center gap-2.5">
									<Icon
										className={`h-6 w-6 ${
											feature.icon === "check" ? "text-primary" : "text-red-500"
										}`}
									/>
									<span className="text-lg">{feature.title}</span>
								</div>
								<ul className="text-foreground/90 ml-12 flex list-disc flex-col gap-2.5 text-sm leading-4 font-light lg:leading-5">
									{feature.details.map((d, idx) => (
										<li key={idx}>{d}</li>
									))}
								</ul>
							</li>
						</ul>
					);
				})}
			</div>
		</div>
	);
}
