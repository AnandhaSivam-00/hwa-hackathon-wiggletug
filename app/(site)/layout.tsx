import Footer from "./_components/layout/footer";
import Header from "./_components/layout/header";

export default function SiteLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <>
            <Header />
            <main className="w-auto h-auto relative overflow-x-clip">
                {children}
            </main>
            <Footer />
        </>
    );
}