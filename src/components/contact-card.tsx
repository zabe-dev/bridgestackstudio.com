import Link from "next/link";
import { ContactCardContent } from "@/types";

export default function ContactCard({
	title,
	description,
	value,
	headerIcon: HeaderIcon,
	linkIcon: LinkIcon,
	linkPrefix,
}: ContactCardContent) {
	return (
		<div className="flex flex-col gap-4 rounded-lg border p-6 shadow-md lg:mx-12 lg:p-10">
			<div className="flex items-center justify-between">
				<p className="text-xl font-bold">{title}</p>
				<HeaderIcon className="text-primary h-10 w-10" />
			</div>

			<p className="text-foreground/95 leading-7 font-light lg:leading-8">{description}</p>

			<Link
				href={`${linkPrefix}${value}`}
				className="border-primary text-primary hover:bg-primary/30 hover:text-foreground/90 mt-4 flex w-full items-center justify-center gap-2.5 rounded-2xl border p-2 font-medium transition-colors duration-500 lg:p-4"
				rel="noopener noreferrer"
			>
				<LinkIcon />
				<span className="hidden sm:inline-block">{value}</span>
			</Link>
		</div>
	);
}
