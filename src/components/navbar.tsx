"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { MENU_ITEMS } from "@/constants";
import { cn } from "@/lib/utils";
import Logo from "./logo";

export default function Navbar() {
	const [activeSection, setActiveSection] = useState("");

	const scrollToTop = (e: React.MouseEvent) => {
		e.preventDefault();
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				const visibleSections = entries
					.filter((e) => e.isIntersecting)
					.map((e) => `#${e.target.id}`)
					.filter((id) => MENU_ITEMS.some((item) => item.href === id));

				if (visibleSections.length > 0) {
					setActiveSection(visibleSections[0]);
				} else {
					setActiveSection("");
				}
			},
			{ rootMargin: "-50% 0px -50% 0px" }
		);

		MENU_ITEMS.forEach((item) => {
			const el = document.getElementById(item.href.slice(1));
			if (el) observer.observe(el);
		});

		return () => observer.disconnect();
	}, []);

	return (
		<motion.aside
			className="bg-aside fixed top-0 left-0 z-100 flex h-screen w-[64px] flex-col items-center overflow-y-auto py-4"
			initial={{ x: -64, opacity: 0 }}
			animate={{ x: 0, opacity: 1 }}
			transition={{ duration: 0.6, ease: "easeOut" }}
		>
			<motion.div
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
			>
				<Link href="#" onClick={scrollToTop} className="block text-center">
					<Logo />
				</Link>
			</motion.div>

			<motion.nav
				className="flex flex-1 justify-center py-2 lg:py-4"
				initial="hidden"
				animate="visible"
				variants={{
					hidden: {},
					visible: {
						transition: {
							delayChildren: 0.3,
							staggerChildren: 0.1,
						},
					},
				}}
			>
				<motion.ul
					className="flex flex-col items-center gap-0"
					variants={{
						hidden: {},
						visible: {
							transition: {
								staggerChildren: 0.1,
							},
						},
					}}
				>
					{MENU_ITEMS.map(({ href, label }, index) => (
						<motion.li
							key={index}
							variants={{
								hidden: {
									opacity: 0,
									x: -50,
								},
								visible: {
									opacity: 1,
									x: 0,
								},
							}}
							transition={{
								duration: 0.5,
								ease: "easeOut",
							}}
						>
							<Link
								href={href}
								className={cn(
									"hover:border-r-primary flex h-28 w-18 items-center justify-center text-center opacity-70 transition-all duration-500 [writing-mode:vertical-lr] hover:opacity-100 lg:text-lg",
									activeSection === href
										? "border-r-primary bg-background border-r opacity-100"
										: ""
								)}
							>
								{label}
							</Link>
						</motion.li>
					))}
				</motion.ul>
			</motion.nav>
		</motion.aside>
	);
}
