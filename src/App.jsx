import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense, memo } from "react";

import ScrollToTop from "./components/ui/ScrollToTop.jsx";

// Memoized static layout components
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import PageLoader from "./components/PageLoader.jsx";

const MemoHeader = memo(Header);
const MemoFooter = memo(Footer);

// Lazy-loaded static pages (route-based splitting)
const Home = lazy(() => import("./SJP-Next/Home.jsx"));
const AboutPage = lazy(() => import("./pages/About.jsx"));
const CurriculumPage = lazy(() => import("./pages/Curriculum.jsx"));
const InfrastructurePage = lazy(() => import("./pages/Infrastructure.jsx"));
const GalleryPage = lazy(() => import("./pages/Gallery.jsx"));
const ContactPage = lazy(() => import("./pages/Contact.jsx"));
const NotFoundPage = lazy(() => import("./pages/PageNotFound.jsx"));
const UniformServicePage = lazy(() => import("./pages/UniformService.jsx"));
const MagazinesPage = lazy(() => import("./pages/Magazines.jsx"));

// Lightweight loader (no layout shift)


export default function App() {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <style>{`
            #root {font-family:"Segoe UI",system-ui,sans-serif}
            #root :is(h1,h2){font-family:Cambria,Georgia,serif;letter-spacing:-.025em;line-height:1.13;text-transform:none}
            #root :is(h3,p,li,nav){font-family:"Segoe UI",system-ui,sans-serif}
            #root p{line-height:1.7}
            #root header nav{column-gap:clamp(12px,1.45vw,28px)}
            #root nav a{letter-spacing:.015em}
            `}</style>

            <MemoHeader />

            {/* Single Suspense for all static routes */}
            <Suspense fallback={<PageLoader />}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/curriculum" element={<CurriculumPage />} />
                    <Route path="/infrastructure" element={<InfrastructurePage />} />
                    <Route path="/gallery" element={<GalleryPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/uniform-service" element={<UniformServicePage />} />
                    <Route path="/magazines" element={<MagazinesPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </Suspense>

            <MemoFooter />
        </BrowserRouter>
    );
}