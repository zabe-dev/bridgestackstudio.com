import { cn } from "@/lib/utils";

interface HeadingProps {
	title: string;
	subTitle: string;
	description?: string;
	position: "left" | "center" | "end";
	coloredText?: string[];
	as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export default function Heading({
	title,
	subTitle,
	position,
	description = "",
	coloredText = [],
	as: Heading = "h1",
}: HeadingProps) {
	const renderTitle = () => {
		return title.split(" ").map((word, index) =>
			coloredText.includes(word) ? (
				<span key={index} className="text-primary">
					{word}{" "}
				</span>
			) : (
				`${word} `
			)
		);
	};

	return (
		<div
			className={cn(
				"flex flex-col gap-4 md:gap-6 lg:gap-8",
				position === "left" && "text-left",
				position === "center" && "mx-auto text-center",
				position === "end" && "text-end"
			)}
		>
			<p className="text-foreground/80 text-xs font-bold tracking-widest uppercase lg:text-sm">
				{subTitle}
				<span className="text-primary">.</span>
			</p>

			<Heading className="leading-tightest text-5xl font-black lg:text-7xl">
				{renderTitle()}
			</Heading>

			{description && (
				<p className="text-foreground/90 leading-7 font-light lg:text-lg lg:leading-8">
					{description}
				</p>
			)}
		</div>
	);
}
