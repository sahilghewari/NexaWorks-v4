"use client";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import DotLife from "@/components/dots/DotLife";

// The ad landing pages supply its own focused navigation and footer.
export default function MarketingChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  if (pathname === "/ai" || pathname === "/free-trial" || pathname.startsWith("/admin")) return <>{children}</>;
  // Pages with a dark top get the overlay header and skip the light inner-page styles.
  const darkPage = ["/pricing", "/roi-calculator"].includes(pathname);
  const darkTop = pathname === "/" || darkPage;
  return (
    <>
      <div className="nw-designed-site contents">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] bg-white px-4 py-3"
        >
          Skip to content
        </a>
        <Navbar enterprise={darkTop} darkPage={darkPage} />
        <main
          id="main-content"
          tabIndex={-1}
          className={`flex-1 ${darkTop ? "" : "nw-inner"}`}
        >
          {children}
        </main>
        <DotLife />
        <Footer enterprise={pathname === "/"} />
      </div>
    </>
  );
}
