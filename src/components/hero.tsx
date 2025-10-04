"use client";

import Image from "next/image";
import Link from "next/link";
import { IconArrowDown, IconPhone } from "@tabler/icons-react";
import { motion } from "motion/react";
import Heading from "./heading";
import RevealOnScroll from "./reveal-on-scroll";
import { Button } from "./ui/button";

export default function Hero() {
	return (
		<section id="hero" className="section__content">
			<div className="w-full lg:w-1/2">
				<RevealOnScroll duration={0.75}>
					<Heading
						title="Your business deserves a website that delivers."
						coloredText={["deserves", "delivers."]}
						subTitle="CUSTOM CODED, LIGHTNING FAST & ZERO HASSLE"
						description="No templates, no page builders — just lightning-fast websites for small businesses in Indiana, fully managed from start to finish."
						position="left"
					/>
					<div className="mt-12 flex flex-col gap-4 lg:flex-row">
						<Button asChild className="text-background p-6 text-sm lg:p-8 lg:text-base">
							<Link href="#contact" className="flex gap-2.5">
								<IconPhone size={18} /> Book a free consultation
							</Link>
						</Button>
						<Button
							asChild
							variant="secondary"
							className="text-primary border-border border p-6 text-sm lg:p-8 lg:text-base"
						>
							<Link href="#services" className="flex gap-2.5">
								<IconArrowDown size={18} /> I want to know more
							</Link>
						</Button>
					</div>
				</RevealOnScroll>
			</div>

			<div className="relative w-full lg:w-1/2">
				<RevealOnScroll duration={0.75}>
					<motion.div
						animate={{ y: [0, -15, 0] }}
						transition={{
							repeat: Infinity,
							ease: "easeOut",
							duration: 4,
						}}
					>
						<Image
							src="/hero-section-image.svg"
							alt="Hero section image"
							width={500}
							height={500}
							priority
							className="mt-24 lg:absolute lg:-top-12 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2"
						/>
					</motion.div>
				</RevealOnScroll>
			</div>
		</section>
	);
}
