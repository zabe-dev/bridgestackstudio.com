import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
	return (
		<footer className="mt-48 mb-12">
			<div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 text-center">
				<div className="flex flex-col gap-4" style={{ marginLeft: "64px" }}>
					<Separator className="w-full" />
					<div className="flex flex-col items-center gap-2 lg:flex-row lg:justify-between">
						<p className="text-foreground/70 text-sm leading-7 font-light lg:leading-8">
							&copy; 2025. All rights reserved.{" "}
							<Link
								href="https://bridgestackstudio.com"
								target="_blank"
								rel="noopener noreferrer"
								className="border-b pb-0.5"
							>
								Bridge Stack Studio.
							</Link>
						</p>
						<p className="text-foreground/70 text-sm leading-7 font-light lg:leading-8">
							Made with ♥️ by{" "}
							<Link
								href="mailto:jay@zabe.dev"
								target="_blank"
								rel="noopener noreferrer"
								className="text-primary border-b pb-0.5"
							>
								@zabe-dev
							</Link>
						</p>
					</div>
				</div>
			</div>
		</footer>
	);
}
