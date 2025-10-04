"use client";

import Link from "next/link";
import { IconMail } from "@tabler/icons-react";
import { motion } from "motion/react";
import { SOCIAL_LINKS } from "@/constants";

export default function Topbar() {
	return (
		<motion.header
			className="bg-background/80 sticky top-0 z-99 flex h-20 items-center justify-between px-4 backdrop-blur-lg lg:mt-2 lg:px-16"
			initial="hidden"
			animate="visible"
			variants={{
				hidden: { opacity: 0, y: -80 },
				visible: { opacity: 1, y: 0 },
			}}
			transition={{ duration: 0.6, ease: "easeOut" }}
		>
			<motion.ul
				className="flex items-center justify-center gap-2 lg:gap-4"
				style={{ marginLeft: "64px" }}
				variants={{
					hidden: {},
					visible: {
						transition: {
							delayChildren: 0.6,
							staggerChildren: 0.1,
						},
					},
				}}
			>
				{SOCIAL_LINKS.map(({ Icon, href }, index) => (
					<motion.li
						key={index}
						variants={{
							hidden: { opacity: 0, y: -20 },
							visible: { opacity: 1, y: 0 },
						}}
						transition={{ duration: 0.5, ease: "easeOut" }}
					>
						<Link
							className="hover:text-primary text-foreground/50 transition-colors duration-500"
							href={href}
							target="_blank"
							rel="noopener noreferrer"
						>
							<Icon size={22} />
						</Link>
					</motion.li>
				))}
			</motion.ul>
			<motion.div
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{
					duration: 0.5,
					delay: 0.3,
					ease: "easeOut",
				}}
			>
				<button>
					<Link
						className="topbar__button flex items-center gap-1.5 lg:gap-2"
						href="mailto:contact@bridgestackstudio.com"
						rel="noopener noreferrer"
					>
						<IconMail size={18} />
						Send us a message
					</Link>
				</button>
			</motion.div>
		</motion.header>
	);
}
