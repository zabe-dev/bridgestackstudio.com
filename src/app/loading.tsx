import { IconLoader2 } from "@tabler/icons-react";

export default function Loading() {
	return (
		<div className="bg-background flex h-full min-h-screen items-center justify-center">
			<IconLoader2 className="text-primary h-8 w-8 animate-spin [animation-duration:0.5s]" />
		</div>
	);
}
