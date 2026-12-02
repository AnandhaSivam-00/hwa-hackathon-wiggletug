import BreadcrumbNav from "@/app/_components/breadcrumb-nav";

export default function ProductLayout({
    children
}: {
    children: React.ReactNode
}) {
    return (
        <section className="min-dvh container-hd relative flex flex-col justify-start items-center pb-12 pt-25">
            <BreadcrumbNav />

            {children}
        </section>
    )
}
