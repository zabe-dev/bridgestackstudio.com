"use client";

import { motion } from "motion/react";
import { servicesCards, servicesTechnologyIcons } from "@/content/services";
import Heading from "./heading";
import RevealOnScroll from "./reveal-on-scroll";
import { HoverEffect } from "./ui/card-hover-effect";
import { LinkPreview } from "./ui/link-preview";

export default function Services() {
	return (
		<section id="services" className="section__content">
			<div className="w-full lg:w-2/5">
				<RevealOnScroll>
					<Heading
						title="We manage your website so you can focus on business."
						coloredText={["manage"]}
						subTitle="EMPOWERING SMALL & LOCAL BUSINESSES"
						description="At Bridge Stack Studio, we handle everything — from custom design and hosting to updates and maintenance — so your website works for you while you grow your business."
						position="left"
					/>
					<div className="mt-12 flex flex-col gap-4">
						<p className="text-foreground/95 leading-7 font-light lg:text-sm lg:leading-8">
							BUILT WITH TRUSTED TECHNOLOGIES
						</p>
						<motion.ul
							className="grid grid-cols-2 gap-4 lg:flex"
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
							{servicesTechnologyIcons.map(({ Icon, label, url }, index) => (
								<motion.li
									key={index}
									variants={{
										hidden: { opacity: 0, y: -40 },
										visible: {
											opacity: 1,
											y: 0,
											transition: { duration: 0.5, ease: "easeOut" },
										},
									}}
								>
									<LinkPreview url={url} className="flex items-center gap-2">
										<Icon
											stroke={1}
											className="text-primary h-10 w-10 transition-colors duration-500"
										/>
										<span className="text-sm">{label}</span>
									</LinkPreview>
								</motion.li>
							))}
						</motion.ul>
					</div>
				</RevealOnScroll>
			</div>

			<div className="w-full lg:w-3/5">
				<RevealOnScroll>
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.5, ease: "easeOut" }}
						className="px-0 lg:px-2.5"
					>
						<HoverEffect items={servicesCards} />
					</motion.div>
				</RevealOnScroll>
			</div>
		</section>
	);
}
