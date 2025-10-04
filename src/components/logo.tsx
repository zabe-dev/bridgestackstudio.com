export default function Logo() {
	return (
		<svg
			viewBox="0 0 200 200"
			xmlns="http://www.w3.org/2000/svg"
			className="bg-background my-2 h-10 w-10 shrink-0 rounded-md lg:my-4 lg:h-12 lg:w-12"
		>
			<text
				x="50%"
				y="50%"
				textAnchor="middle"
				dominantBaseline="middle"
				fontFamily="Poppins, sans-serif"
				fontSize="105"
				fontWeight="900"
				fill="currentColor"
			>
				B
			</text>
			<circle cx="75%" cy="60%" r="7%" fill="#22c55e" />
		</svg>
	);
}
