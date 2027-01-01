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
            :root{--red:#991b1b;--ivory:#f5e4c9;--white:#fff}
body,#root{background:white;color:var(--red)}
#root :where([class*="text-"],p,h1,h2,h3,h4,em,small,a,li,span){color:inherit!important}
#root :is(header,footer,.bg-red-800,.bg-red-500,.paint-day a,.paint-day small,#sjp-senior,#sjp-history,[class*="whatsapp-button"]){background:var(--red)!important;color:white!important}
#root :is(.bg-white,.bg-gray-50,.bg-school-white,input,textarea,select){background:white!important;color:var(--red)!important}
#root :is(#sjp-primary,#sjp-campus,#sjp-history>div,.bg-school-secondary){background:var(--ivory)!important;color:var(--red)!important}
#root :is(#sjp-campus){background-image:linear-gradient(#f5e4c9f5,#f5e4c9f5),url('/images/overlay.png')!important;background-size:620px!important}
#root header .bg-yellow-400{background:var(--ivory)!important}
#root header a:hover{text-decoration:underline;text-underline-offset:6px}
#root [class*="shadow"]{box-shadow:0 5px 18px #991b1b14!important}
#root :is(.bg-gray-50,.bg-white,#sjp-history>div,section div[class*="shadow"],section img.rounded-2xl,.paint-day a,section button){transition:translate .23s ease,box-shadow .23s ease,scale .25s ease}
@media(hover:hover) and (pointer:fine){
#root :is(#sjp-history>div,section div[class*="shadow"],section img.rounded-2xl,.paint-day a,section button):is(:hover,:focus-visible){box-shadow:0 16px 32px #991b1b38!important}
}
@media(prefers-reduced-motion:no-preference){
@supports(animation-timeline:view()){
@keyframes sjpReveal{from{opacity:.2;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
#root section:not(.paint-day)>div:not(.fixed){animation:sjpReveal linear both;animation-timeline:view();animation-range:entry 0% entry 24%}
}
@media(hover:hover) and (pointer:fine){
#root :is(#sjp-history>div,section div[class*="shadow"],.paint-day a,section button):hover{translate:0 -5px}
#root section img.rounded-2xl:hover{scale:1.025}
}}
@media(prefers-reduced-motion:reduce){#root *{transition:none!important;animation:none!important}}
@media(min-width:1280px){
#root{--edge:4vw!important;width:100%;max-width:none;padding-inline:0}
#root header>.max-w-7xl{max-width:none;padding-inline:4vw}
#root section>.max-w-7xl,#root footer .max-w-7xl{max-width:92vw}
#root .paint-day article{width:39%;margin-left:4vw}
#root .paint-day h1{font-size:5.25vw}
#root .paint-day figure{right:0;width:57%;height:100%}
#root .paint-day{min-height:29vw}
#root :is(#sjp-primary,#sjp-senior,#sjp-campus) .max-w-xl{max-width:100%}
#root #sjp-history>div>div:first-child{width:22%}
#root #sjp-history>div>div:last-child{flex:1;min-width:0}
#root :is(#sjp-history,#sjp-primary,#sjp-senior,#sjp-campus) p{font-size:clamp(17px,1.08vw,24px)}
}
#root :is(img,video,iframe,form,input,textarea,select){max-width:100%}
#root :is(.grid,.flex)>*{min-width:0}
#root :is(p,li,h1,h2,h3,footer a){overflow-wrap:anywhere}
#root header .w-64{width:auto}
#root header>div:first-child>a{flex-shrink:0}
@media(max-width:1279px){
#root header>div:first-child>.hidden{display:none}
#root header>div:first-child>button{display:grid;place-items:center;min-width:44px;min-height:44px}
#root header>div.bg-school-white{display:block;position:absolute;width:100%;top:100%;background:white!important;color:var(--red)!important}
#root header .max-h-64{max-height:calc(100dvh - 90px);overflow-y:auto}
#root header .max-h-0{visibility:hidden}
#root header .bg-school-white a{display:grid;place-items:center;width:100%;min-height:44px;margin:0}
#root footer{padding-inline:4vw}
#root footer>.flex{flex-wrap:wrap;gap:24px}
}
@media(max-width:1023px){
#root :is(#sjp-primary,#sjp-senior,#sjp-campus>div){display:flex;flex-direction:column}
#root :is(#sjp-primary,#sjp-campus>div){flex-direction:column-reverse}
#root :is(#sjp-primary,#sjp-senior,#sjp-campus) .max-w-xl{max-width:100%;width:100%}
#root .paint-day{display:flex;flex-direction:column;text-align:center}
#root .paint-day article{width:100%;margin:0;padding:32px 4vw 12px}
#root .paint-day figure{position:relative;width:100%;height:auto;margin:0}
#root .paint-day img{height:auto;width:100%;object-fit:contain}
#root .paint-day h1{font-size:clamp(34px,11vw,70px)}
#root :is(input,textarea,select){font-size:16px}
}
@media(max-width:600px){
#root header>div:first-child{padding:10px 3vw}
#root header>div:first-child>a{flex-shrink:1;gap:7px}
#root header img{width:42px;height:42px}
#root header :is(h1,h2,p){font-size:clamp(13px,4vw,18px);line-height:1.25}
#root section:not(.paint-day){padding-inline:4vw}
#root section h2{font-size:clamp(23px,6.8vw,32px)}
#root section .px-8{padding-inline:16px}
#root footer{padding-inline:5vw}
}
@media(min-width:1280px){
#root :is(.max-w-6xl,.max-w-7xl,.container){max-width:92vw}
#root header>.max-w-7xl{max-width:100%}
#root footer{padding-inline:4vw}
}
#root section.paint-day{color:var(--red)!important}
@media(min-width:600px) and (max-width:1366px){
#root footer{padding:0}
#root footer>div:first-child{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));padding:36px 4vw;gap:3vw;align-items:center}
#root footer>div:first-child>div{width:100%;min-width:0}
#root footer>div:first-child>div:first-child img{width:clamp(56px,8vw,90px);height:auto;flex:none}
#root footer>div:first-child>div:first-child span{font-size:clamp(17px,2.1vw,24px)}
#root footer p{font-size:16px;text-align:left;max-width:42ch}
#root footer .bg-gray-50{padding:clamp(16px,2.3vw,32px)}
#root footer li{font-size:16px;line-height:1.55;gap:10px}
#root footer>div:last-child{justify-content:center;text-align:center;padding:20px 80px;gap:10px 30px}
}
@media(min-width:600px) and (max-width:739px){#root footer>div:first-child{grid-template-columns:1fr}#root footer p{max-width:none}}
#root header>div:first-child>a img{width:clamp(52px,13vw,76px);height:auto;aspect-ratio:1;flex:none}
#root header>div:first-child>a h1{font:800 clamp(18px,5.55vw,31px)/1.1 Georgia,serif;letter-spacing:-.025em;white-space:nowrap}
#root header>div:first-child>a h2{margin-top:4px;font:600 clamp(14px,4vw,20px)/1.15 system-ui,sans-serif;letter-spacing:.025em;white-space:nowrap}
@media(min-width:1280px) and (max-width:1439px){#root header>div:first-child>a h1{font-size:26px}#root header>div:first-child>a img{width:68px}#root header nav a{font-size:13px}}
#root footer>div:first-child>div:first-child>.flex img{width:clamp(58px,10vw,108px);height:auto;flex:none}
#root footer>div:first-child>div:first-child>.flex span{font:600 clamp(14px,2vw,21px)/1.3 system-ui,sans-serif;letter-spacing:0}
#root footer>div:first-child>div:first-child>.flex span::first-line{font:800 clamp(18px,2.65vw,32px)/1.25 Georgia,serif}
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