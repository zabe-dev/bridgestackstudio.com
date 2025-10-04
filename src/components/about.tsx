"use client";

import Image from "next/image";
import Link from "next/link";
import { IconHeartHandshake, IconHelpHexagon } from "@tabler/icons-react";
import { motion } from "motion/react";
import Heading from "./heading";
import RevealOnScroll from "./reveal-on-scroll";
import { Button } from "./ui/button";

export default function About() {
	return (
		<section id="about" className="section__content">
			<div className="relative w-full lg:w-1/2">
				<RevealOnScroll>
					<motion.div
						animate={{ y: [0, -15, 0] }}
						transition={{
							repeat: Infinity,
							ease: "easeOut",
							duration: 4,
						}}
					>
						<Image
							src="/about-section-image.svg"
							alt="Hero section image"
							width={500}
							height={500}
							priority
							className="mt-24 lg:absolute lg:top-8 lg:left-0 lg:mt-0"
						/>
					</motion.div>
				</RevealOnScroll>
			</div>

			<div className="w-full lg:w-1/2">
				<RevealOnScroll>
					<Heading
						title="What sets us apart?"
						coloredText={["apart?"]}
						subTitle="WHO WE ARE"
						position="left"
					/>
					<p className="text-foreground/95 mt-6 leading-7 font-light lg:text-lg lg:leading-8">
						<span className="text-xl font-bold">Bridge Stack Studio</span> is an Indiana-based web
						agency dedicated in helping small and local businesses establish a stronger online
						presence. Unlike traditional agencies, we build lightning-fast, fully custom websites
						from the ground up — no template, page builders or WordPress. Our approach is rooted in
						smart strategy, modern design, and hand-coded performance to ensure your business stands
						out and your website works as hard as you do.
					</p>
					<p className="text-foreground/95 mt-6 leading-7 font-light lg:text-lg lg:leading-8">
						Beyond web design and development, we handle the essentials that keep your site running
						smoothly — hosting, maintenance, updates, and ongoing support — so you don’t have to
						juggle multiple vendors. Whether you’re launching your first website or looking to
						replace an outdated one, our services are tailored to your goals and built to grow with
						your business, giving you a complete, worry-free online solution.
					</p>

					<div className="mt-12 flex flex-col gap-4 lg:flex-row">
						<Button asChild className="text-background p-6 text-sm lg:p-8 lg:text-base">
							<Link href="#contact" className="flex gap-2.5">
								<IconHeartHandshake size={18} /> Partner with BridgeStackStudio
							</Link>
						</Button>
						<Button
							asChild
							variant="secondary"
							className="text-primary border-border border p-6 text-sm lg:p-8 lg:text-base"
						>
							<Link href="#faqs" className="flex gap-2.5">
								<IconHelpHexagon size={18} /> Frequently asked questions
							</Link>
						</Button>
					</div>
				</RevealOnScroll>
			</div>
		</section>
	);
}
