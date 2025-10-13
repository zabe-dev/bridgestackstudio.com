import { Metadata } from "next";
import { Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/constants";
import "./globals.css";

export const metadata: Metadata = {
	title: {
		default: `Web Design & Development Agency in Indiana | ${SITE_TITLE}`,
		template: "%s", // Set default value instead
	},
	description: SITE_DESCRIPTION,
	metadataBase: new URL(process.env.NODE_ENV === "production" ? SITE_URL : "http://localhost:3000"),
	icons: [
		{ rel: "icon", url: "/favicon.ico" },
		{
			rel: "icon",
			url: "/favicon-16x16.png",
			sizes: "16x16",
			type: "image/png",
		},
		{
			rel: "icon",
			url: "/favicon-32x32.png",
			sizes: "32x32",
			type: "image/png",
		},
		{
			rel: "icon",
			url: "/android-chrome-192x192.png",
			sizes: "192x192",
			type: "image/png",
		},
		{
			rel: "icon",
			url: "/android-chrome-512x512.png",
			sizes: "512x512",
			type: "image/png",
		},
		{
			rel: "apple-touch-icon",
			url: "/apple-touch-icon.png",
			sizes: "180x180",
		},
	],
};

const poppins = Poppins({
	variable: "--font-poppins",
	subsets: ["latin"],
	weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
	display: "swap",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" className="dark text-sm/6">
			<body className={`${poppins.className} relative min-w-96 antialiased`}>
				{children}
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	);
}
