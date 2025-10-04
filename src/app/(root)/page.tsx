import { Metadata } from "next";
import About from "@/components/about";
import Contact from "@/components/contact";
import Faqs from "@/components/faqs";
import Hero from "@/components/hero";
import Pricing from "@/components/pricing";
import Services from "@/components/services";

export const metadata: Metadata = {
	title: "Web Design & Development Agency in Indiana",
	description:
		"Bridge Stack Studio creates web design and development solutions dedicated to helping small businesses in Indiana establish a stronger online presence.",
};

export default function Home() {
	return (
		<>
			<Hero />
			<Services />
			<About />
			<Pricing />
			<Faqs />
			<Contact />
		</>
	);
}
