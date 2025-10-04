import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import Topbar from "@/components/topbar";

export default function PageLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<>
			<Topbar />
			<Navbar />
			<main className="flex flex-col justify-center px-2 lg:px-16" style={{ marginLeft: "64px" }}>
				{children}
			</main>
			<Footer />
		</>
	);
}
