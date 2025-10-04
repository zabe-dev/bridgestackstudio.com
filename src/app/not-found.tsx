"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

export default function Loading() {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.5 }}
			className="bg-background flex min-h-[100dvh] flex-col items-center justify-center px-6 sm:px-12"
		>
			<motion.div
				animate={{ y: [0, 15, 0] }}
				transition={{
					repeat: Infinity,
					ease: "easeOut",
					duration: 2.5,
				}}
			>
				<Image
					src="/404.svg"
					alt="Illustration of page not found"
					width={500}
					height={500}
					className="max-h-[60vh] w-auto sm:h-96"
					priority
				/>
			</motion.div>
			<div className="mt-8 text-center sm:mt-12">
				<p className="text-foreground/90 text-base leading-7 font-light lg:text-xl lg:leading-8">
					Sorry, page not found. Go back to{" "}
					<Link
						href="/"
						aria-label="Go back to homepage"
						className="text-primary border-primary hover:text-primary/70 hover:border-b-primary/70 border-b pb-0.5 transition-colors duration-500"
					>
						homepage
					</Link>
					.
				</p>
			</div>
		</motion.div>
	);
}
