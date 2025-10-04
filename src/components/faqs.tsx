"use client";

import Link from "next/link";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/content/faqs";
import Heading from "./heading";
import RevealOnScroll from "./reveal-on-scroll";

export default function Faqs() {
	return (
		<section id="faqs" className="section__content lg:mt-48">
			<div className="w-full lg:w-1/2">
				<RevealOnScroll>
					<Heading
						title="Frequently asked questions."
						coloredText={["Frequently"]}
						subTitle="EVERYTHING YOU NEED TO KNOW"
						position="left"
					/>
					<p className="text-foreground/95 mt-10 max-w-lg leading-7 font-light lg:text-lg lg:leading-8">
						If you can&#39;t find what you are looking for,{" "}
						<Link
							href="#contact"
							className="hover:text-primary hover:border-b-primary border-b-primary border-b-2 transition-colors duration-500"
						>
							get in touch.
						</Link>
					</p>
				</RevealOnScroll>
			</div>

			<div className="w-full lg:w-1/2">
				<RevealOnScroll>
					<Accordion type="single" collapsible className="mt-12 w-full" defaultValue="item-1">
						{faqs.map(({ question, answer }, index) => (
							<AccordionItem key={index} value={`item-${index + 1}`} className="space-y-4">
								<AccordionTrigger className="text-foreground/80 text-base font-bold tracking-widest uppercase lg:text-lg">
									{question}
								</AccordionTrigger>
								<AccordionContent>
									<p className="text-foreground/95 leading-7 font-light lg:text-lg lg:leading-8">
										{answer}
									</p>
								</AccordionContent>
							</AccordionItem>
						))}
					</Accordion>
				</RevealOnScroll>
			</div>
		</section>
	);
}
