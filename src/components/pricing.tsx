"use client";

import { motion } from "motion/react";
import { pricingPlanCardContent } from "@/content/pricing";
import Heading from "./heading";
import PricingCard from "./pricing-card";
import RevealOnScroll from "./reveal-on-scroll";

export default function Pricing() {
	return (
		<section id="pricing" className="section__content">
			<div className="w-full">
				<RevealOnScroll>
					<Heading
						title="Pricing & Pricing"
						coloredText={["&"]}
						subTitle="INVEST IN YOUR BUSINESS GROWTH AND SUCCESS"
						description="Choose the plan that fits your needs and grow your business with confidence."
						position="center"
					/>
				</RevealOnScroll>
			</div>

			<div className="w-full">
				<motion.div
					className="mt-24 grid grid-cols-1 gap-4 px-0 lg:grid-cols-3 lg:gap-6 lg:px-24"
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true }}
					variants={{
						hidden: {},
						visible: {
							transition: {
								staggerChildren: 0.2,
							},
						},
					}}
				>
					{pricingPlanCardContent.map((card, index) => (
						<motion.div
							key={index}
							variants={{
								hidden: { opacity: 0, y: 60 },
								visible: {
									opacity: 1,
									y: 0,
									transition: {
										duration: 0.6,
										ease: "easeOut",
									},
								},
							}}
						>
							<PricingCard
								isPopular={card.isPopular}
								title={card.title}
								description={card.description}
								price={card.price}
								subPrice={card.subPrice}
								cta={{ href: "#contact", text: "Schedule a call" }}
								features={card.features}
							/>
						</motion.div>
					))}
				</motion.div>
			</div>
		</section>
	);
}
