import React, { useState, useEffect } from "react";
import { Button } from "../components/ui/button.jsx";
import {Link} from "react-router-dom";
import { FloatingWhatsApp } from 'react-floating-whatsapp';

function Counter({ end, label }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let start = 0;
        const duration = 2000;
        const stepTime = Math.abs(Math.floor(duration / end));
        const timer = setInterval(() => {
            start += 1;
            setCount(start);
            if (start >= end) clearInterval(timer);
        }, stepTime);
        return () => clearInterval(timer);
    }, [end]);

    return (
        <div className="rounded-2xl bg-school-secondary p-6 text-center shadow-md hover:scale-105 transition">
            <p className="text-4xl font-bold text-red-800">{count}+</p>
            <p className="mt-1 text-xl text-red-800 uppercase font-medium">{label}</p>
        </div>
    );
}

export default function Home() {
    const hero = React.useRef(null);
    React.useLayoutEffect(() => {
        const header = document.querySelector("header");
        if (!header) return;
        const measure = () => hero.current?.style.setProperty("--school-header", header.offsetHeight + "px");
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(header);
        return () => observer.disconnect();
    }, []);
    const [current, setCurrent] = useState(0);

    const reviews = [
        { text: `"The teachers are highly experienced and dedicated to student success. They provide a supportive learning environment and encourage students to excel in academics and extracurricular activities."` },
        { text: `"St John Peter Matriculation School offers reasonable fees and high-quality courses. Excellent institution."` },
        { text: `"The curriculum is very relevant and helps students prepare for their future. Overall, the school offers excellent support and resources for learning!"` },
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % reviews.length);
        }, 4000);
        return () => clearInterval(timer);
    }, [reviews.length]);

    const toppers = [
        { name: "SUDHEESH P", mark: "487/500", image: "/images/home/toppers/sudheesh.jpeg" },
        { name: "DHARANI R", mark: "479/500", image: "/images/home/toppers/dharani.jpg.jpeg" },
        { name: "LEKHA K", mark: "478/500", image: "/images/home/toppers/lekha.jpg.jpeg" },
    ];

    return (
        <main className="flex-grow font-sans text-gray-800 bg-school-secondary">
            <FloatingWhatsApp
                phoneNumber="+918778837765"
                accountName="Support Team"
                chatMessage="Hi 👋 How can we help you?"
                placeholder="Type your message..."
                statusMessage="Typically replies within minutes"
                allowClickAway={true}
                notification={true}
                notificationDelay={5}
            />
            {/* Hero Section */}
            <section ref={hero} className="paint-day" aria-label="School admissions">
                <style>{`
.paint-day{position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;background:linear-gradient(115deg,#fffbf1 28%,#fff0cd);color:#152949}
.paint-day article{position:relative;z-index:1;margin:5vw 0 5vw 6%;width:39%}
.paint-day small{font:bold clamp(12px,1vw,18px) Arial,sans-serif;letter-spacing:.2em;color:#982138}
.paint-day h1{font:bold 5.65vw/.99 Georgia,serif;letter-spacing:-.055em;margin:1.6vw 0 2vw;color:#142849}
.paint-day em{color:#a61d36}
.paint-day p{font:bold clamp(18px,1.8vw,40px)/1.25 Arial,sans-serif;color:#142849;margin:0 0 1.8vw}
.paint-day a{display:inline-block;background:#922037;color:white;border-radius:30px;padding:13px 25px;font:bold 16px Arial,sans-serif}
.paint-day a:hover{background:#142849}
.paint-day figure{margin:0;width:57%;position:absolute;right:0;bottom:0}
.paint-day figure:before{content:"";position:absolute;inset:7% -16% -65% 2%;border-radius:50%;background:#ffc84c;transform:rotate(-12deg);z-index:-1}
.paint-day img{display:block;width:100%;height:auto}
.paint-day svg{position:absolute;width:17%;left:33%;top:5%}
@media(max-width:760px){.paint-day{display:block;text-align:center}.paint-day article{width:auto;margin:0;padding:34px 8px 0}.paint-day h1{font-size:clamp(32px,12vw,72px);margin:14px 0 16px}.paint-day p{margin-bottom:16px}.paint-day figure{position:relative;width:100%;margin-top:8px}.paint-day svg{left:80%;top:2%}}
.paint-day{background:radial-gradient(circle at 2% 9%,#ff685b 0 1%,transparent 1.1%),radial-gradient(circle at 29% 88%,#17bcae 0 .65%,transparent .7%),radial-gradient(circle at 53% 8%,#ffb21d 0 1%,transparent 1.1%),radial-gradient(circle at 95% 10%,#ff4883 0 1.1%,transparent 1.2%),linear-gradient(110deg,#fff6db 15%,#fffdf2 40%,#8ceaf2 85%)}
.paint-day figure:before{inset:30% -26% -66% 17%;background:linear-gradient(125deg,#bee6cb,#76cece);box-shadow:none}
.paint-day small{background:#ffdc45;color:#182755;display:inline-block;padding:7px 15px;transform:rotate(-3deg);border-radius:6px}
.paint-day em{color:#cc205d}
.paint-day a{background:#163785}
.paint-day p{color:#006666}
.paint-day img{filter:brightness(1.025) saturate(1.07) drop-shadow(0 -3px 0 white)}
.paint-day figure:after{content:"";position:absolute;top:3%;left:4%;width:1vw;height:1vw;border-radius:50%;background:#ff5d48;box-shadow:-2vw 2vw #ffb312,1vw 3vw #7855da,4vw -1vw #06a8ab}
@media(max-width:760px){.paint-day figure:before{inset:27% -15% -58% 6%}.paint-day figure{margin-top:24px}.paint-day{background:linear-gradient(#fff6db 40%,#94f2ff)}}
@media(min-width:761px){
.paint-day{--available:calc(100dvh - var(--school-header,100px));min-height:var(--available)}
.paint-day article{margin-block:18px}
.paint-day h1{font-size:min(5.2vw,12dvh);margin-block:min(1.6vw,3dvh)}
.paint-day figure{width:min(59%,calc(var(--available) * 1.6))}
}
                `}</style>
                <svg viewBox="0 0 210 152" fill="none" aria-hidden="true">
                    <path d="M6 101q59 22 69-11c9-28-39-14-13 7s65-7 80-43" stroke="#216e79" strokeWidth="3" strokeDasharray="6 7"/>
                    <path d="M102 40L197 8l-41 71-13-29z" fill="#138782"/>
                    <path d="M143 50l54-42-47 56-12 9z" fill="#0d445c"/>
                </svg>
                <article>
                    <small>ADMISSIONS</small>
                    <h1>Registration<br/><em>Starts Soon</em></h1>
                    
                    <Link to="/contact">Enquire Now ↗</Link>
                </article>
                <figure><img src="/images/home/painted-hands.webp" alt="Seven pupils showing their colourful painted hands" width="1080" height="720" loading="eager" fetchPriority="high" /></figure>
            </section>

            <section className="bg-red-800 py-12 bg-[url('/images/overlay.png')] bg-cover bg-center bg-blend-overlay">
                {/* Inner Container */}
                <div
                    className="mx-auto max-w-7xl
                   bg-school-secondary
                   rounded-3xl shadow-2xl
                   flex flex-col md:flex-row
                   items-center justify-between
                   px-6 md:px-16 py-10 md:py-16
                   bg-[url('/images/overlay.png')] bg-cover bg-center bg-blend-overlay"
                >
                    {/* Image Section */}
                    <div className="flex justify-center md:w-2/3">
                        <img
                            loading="lazy"
                            src="/images/35.png"
                            alt="Infrastructure"
                            className="w-full max-w-xl md:max-w-3xl
                           max-h-72 md:max-h-[480px]
                           object-contain"
                        />
                    </div>

                    {/* Text Section */}
                    <div
                        className="relative z-10 flex flex-col justify-center items-start px-6 md:px-20 mb-10 md:mb-0 text-left">
                        <h2 className="text-3xl md:text-5xl font-extrabold uppercase text-red-800 leading-tight">
                            35 Years of
                            <br/> Educational Excellence
                        </h2>
                        <h3 className="text-lg md:text-2xl font-semibold text-red-900 mt-3">
                            Nurturing Young Minds Since 1991
                        </h3>
                        <p className="mt-6 text-base md:text-lg text-gray-700 leading-relaxed">
                            For over three and a half decades, St. John Peter Matriculation School has been
                            a center of academic excellence, character building, and holistic development.
                            Rooted in strong values and progressive education, we continue to inspire
                            generations of learners to achieve their fullest potential.
                        </p>

                        <div className="mt-6 w-full h-1 bg-red-500 rounded-full"></div>
                    </div>
                </div>
            </section>


            {/* Curriculum KG to V */
            }
            <section className="flex flex-col-reverse md:flex-row justify-between py-8
               bg-[url('/images/overlay.png')]
               bg-cover bg-center bg-blend-overlay">
                <div className="flex items-center md:w-2/3 py-8">
                    <div className="bg-gray-50 p-8 md:p-20 md:rounded-r-3xl shadow-2xl z-index-10">
                        <h3 className="text-2xl font-semibold text-red-800 mb-4">KG to Class V</h3>
                        <div className="flex flex-col gap-4">
                            <p className="text-gray-700 space-y-8 leading-relaxed">
                                Our <b>CBSE-pattern curriculum</b> for KG to Class V emphasizes thematic and activity-based
                                learning in Tamil, English, Math, Science, and Life Skills. Interactive lessons, small
                                group activities, and regular assessments nurture all-round child development.</p>
                            <p className="flex gap-2 text-gray-700 space-y-8 leading-relaxed">
                                &#9658;<span><b>KG Special Focus:</b> Montessori activities, active learning methodology, fine motor skill development, moral-based education, little leadership enhancement program, and hands-on "learning by doing" to spark curiosity and confidence from the start.</span>
                            </p>
                            <p className="flex gap-2 text-gray-700 space-y-8 leading-relaxed">
                                &#9658;<span><b>Classes I to V:</b> Progressive skill-building with integration of arts, sports, music, drama, and value-based education for holistic growth.</span>
                            </p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col md:w-2/3 px-8">
                    <div className="flex flex-col justify-center px-4 md:px-32 items-center">
                        <h2 className="text-4xl font-bold uppercase text-red-800 text-center">
                            Curriculum
                        </h2>
                        <h2 className="text-2xl font-semibold text-red-800 uppercase text-center">
                            at St. John Peter
                        </h2>
                    </div>
                    <div className="flex justify-center items-center">
                        <div className="w-full max-w-xl h-auto border-4 border-white shadow-xl rounded-tr-[4rem] rounded-bl-[4rem] rounded-2xl" style={{overflow:"hidden",background:"radial-gradient(circle at 84% 12%,#ffce61 0 6%,transparent 6.2%),radial-gradient(circle at 8% 90%,#70cabe 0 24%,transparent 24.3%),linear-gradient(140deg,#fff1cf,#ffceab)"}}><img
                            loading={"lazy"}
                            src="/images/home/primary-letters.webp"
                            alt="Children learning with colourful alphabet letters"
                            width="1080" height="720"
                            style={{width:"100%",height:"auto",clipPath:"polygon(0.00% 76.5%,6.67% 76.5%,6.33% 66%,7.67% 57.5%,10.00% 54.5%,13.33% 52.5%,14.00% 50%,10.67% 41.5%,12.00% 41%,11.67% 35%,12.67% 31.5%,15.67% 28.5%,19.33% 28%,22.00% 29.5%,24.00% 33%,24.00% 41%,25.00% 41.5%,21.67% 50.5%,26.00% 52%,28.67% 55.5%,32.00% 71.5%,31.33% 73.5%,34.33% 74%,40.00% 73.5%,42.33% 71%,40.33% 67%,40.00% 57.5%,41.33% 55%,45.33% 52.5%,42.67% 40%,42.67% 36.5%,44.33% 32.5%,48.00% 30%,51.67% 31%,54.33% 35%,55.00% 43%,52.00% 52%,56.67% 54%,59.00% 66%,57.00% 73.5%,66.00% 73.5%,71.00% 70.5%,72.00% 56%,74.33% 52%,79.00% 48%,77.00% 41%,75.67% 31.5%,77.00% 26%,80.33% 22%,84.67% 21.5%,88.33% 24.5%,90.00% 29%,90.00% 35.5%,89.00% 40.5%,86.67% 46.5%,92.33% 50.5%,94.67% 56.5%,96.00% 76%,100.00% 76.5%,100.00% 100%,0.00% 100%)"}}
                        /></div>
                    </div>
                </div>
            </section>

            {/* Curriculum VI to X */}
            <section className="bg-red-800 flex flex-col md:flex-row justify-between py-8 mx-auto
               bg-[url('/images/overlay.png')]
               bg-cover bg-center bg-blend-overlay">
                <div className="flex flex-col md:w-2/3">
                    <div className="flex flex-col justify-center px-4 md:px-32 items-center mb-12">
                        <h2 className="text-4xl font-bold uppercase text-gray-50 text-center">
                            Curriculum
                        </h2>
                        <h2 className="text-2xl font-semibold text-gray-50 uppercase text-center">
                            at St. John Peter
                        </h2>
                    </div>
                    <div className="flex justify-center items-center">
                        <div className="w-full max-w-xl h-auto border-4 border-white shadow-xl rounded-tl-[4rem] rounded-br-[4rem] rounded-2xl" style={{overflow:"hidden",background:"radial-gradient(circle at 84% 12%,#ffce61 0 6%,transparent 6.2%),radial-gradient(circle at 8% 90%,#70cabe 0 24%,transparent 24.3%),linear-gradient(140deg,#b5dafc,#e5f8ff)"}}><img
                            loading={"lazy"}
                            src="/images/home/secondary-students.webp"
                            alt="Four secondary students with textbooks"
                            width="1080" height="720"
                            style={{width:"100%",height:"auto",clipPath:"polygon(20.00% 100%,18.67% 85.5%,16.00% 84.5%,15.00% 64%,15.00% 52.5%,13.33% 51.5%,15.33% 40.5%,16.67% 38.5%,21.00% 36%,21.67% 34%,20.00% 28%,20.33% 22.5%,22.00% 19.5%,25.33% 18.5%,28.00% 20.5%,28.67% 29%,26.67% 35%,36.33% 38%,34.67% 32.5%,35.00% 28.5%,37.33% 24.5%,40.33% 24%,42.67% 26%,43.33% 34%,42.00% 39%,50.33% 44%,53.33% 40.5%,56.33% 39.5%,55.67% 36%,54.67% 34%,54.67% 28.5%,56.33% 24.5%,59.67% 23%,62.67% 25%,63.33% 28%,63.00% 35%,61.33% 38.5%,62.67% 41%,64.67% 35.5%,67.67% 33%,67.33% 30%,65.00% 26.5%,63.67% 17.5%,65.67% 14%,68.33% 13%,70.67% 14%,73.00% 22%,72.00% 28%,79.00% 33.5%,80.67% 37.5%,82.33% 47%,82.00% 47.5%,82.67% 58%,82.00% 72%,81.67% 100%,75.67% 100%,74.00% 83.5%,73.67% 100%,65.00% 100%,65.00% 87%,63.33% 84.5%,63.00% 100%,53.67% 100%,52.00% 69%,50.33% 68%,49.33% 83.5%,46.33% 86.5%,46.33% 100%,32.33% 100%,31.67% 81.5%,31.33% 100%,25.67% 100%,25.00% 83%,24.67% 100%)"}}
                        /></div>
                    </div>
                </div>
                <div className="flex py-8 items-center">
                    <div className="bg-gray-50 p-8 md:p-20 md:rounded-l-3xl shadow-2xl z-index-10">
                        <h3 className="text-2xl font-semibold text-red-800 mb-4">Class VI to X: Empowering Future Leaders</h3>
                        <div className="flex flex-col gap-4">
                            <p className="text-gray-700 space-y-8 leading-relaxed">
                                Follow our <b>Samacheer Government Unified Syllabus</b>, emphasizing thematic and
                                activity-based learning. We nurture all-round child development through:</p>
                            <p className="flex gap-2 text-gray-700 space-y-8 leading-relaxed">
                                &#9658;<span>Interactive lessons and small-group activities</span>
                            </p>
                            <p className="flex gap-2 text-gray-700 space-y-8 leading-relaxed">
                                &#9658;<span>Regular assessments for personalized growth</span>
                            </p>
                            <p className="flex gap-2 text-gray-700 space-y-8 leading-relaxed">
                                &#9658;<span>Life Skills and extracurricular programs</span>
                            </p>
                            <p className="flex gap-2 text-gray-700 space-y-8 leading-relaxed">
                                &#9658;<span>Speed Maths (Abacus) for mental agility</span>
                            </p>
                            <p className="flex gap-2 text-gray-700 space-y-8 leading-relaxed">
                                &#9658;<span>Seamless integration of arts, sports, music, drama, and value-based education</span>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Infrastructure */}
            <section className=" py-10 gap-8
               bg-[url('/images/overlay.png')]
               bg-cover bg-center bg-blend-overlay">

                <div className="flex flex-col-reverse lg:flex-row justify-between max-w-7xl mx-auto">
                    <div className="flex items-center justify-center px-4 md:px-8 lg:px-0">
                        <div className="bg-gray-50 p-6 md:p-10 lg:p-14 rounded-3xl shadow-xl w-full max-w-xl">
                            <ul className="list-disc list-inside space-y-3 text-gray-700">
                                <li>Separate, well-equipped labs for Computer and Science practicals</li>
                                <li>Audio-visual rooms for multimedia learning experiences</li>
                                <li>Dedicated play area and sports facilities</li>
                                <li>Digital classrooms with modern teaching aids</li>
                                <li>Separate block for girls ensuring safety</li>
                            </ul>
                        </div>
                    </div>
                    <div className="flex flex-col px-8">
                        <div className="flex flex-col justify-center px-4 md:px-32 items-center">
                            <h2 className="text-4xl font-bold uppercase text-red-800 text-center">
                                Infrastructure
                            </h2>
                            <h3 className="text-xl md:text-2xl font-semibold text-red-800 uppercase text-center">
                                at St. John Peter
                            </h3>
                        </div>
                        <div className="flex justify-center items-center">
                            <div className="mt-5 grid w-full max-w-xl grid-cols-2 gap-3">
                                <img loading="lazy" src="/images/home/digital-classroom.webp" alt="Teacher using a digital board in class" className="col-span-2 aspect-[5/2] w-full rounded-2xl object-cover shadow-md" />
                                <img loading="lazy" src="/images/home/science-lab.webp" alt="Students conducting a science practical" className="aspect-[3/2] w-full rounded-2xl object-cover shadow-md" />
                                <img loading="lazy" src="/images/home/computer-lab.webp" alt="Teacher helping a student in the computer lab" className="aspect-[3/2] w-full rounded-2xl object-cover shadow-md" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* Counters */}
            <section className="flex flex-col md:flex-row gap-6 px-8 py-12 bg-red-800 justify-center">
                <div className="grid grid-cols-2 md:grid-cols-1 gap-6 min-w-52">
                    <Counter end={1000} label="Students"/>
                    <Counter end={70} label="Faculty"/>
                </div>
                <div className="rounded-2xl bg-school-secondary p-6 shadow-md max-w-6xl w-full">
                    <h2 className="text-4xl font-bold text-red-800 uppercase text-center">Quick updates & notices</h2>
                    <ul className="list-disc list-inside space-y-2 pt-4 px-8">
                        <li><b>Admission Open</b> for 2026-2027 Academic Year</li>
                        <li><b>Results</b> publishing soon</li>
                        <li><b>Reopening date</b> announced later</li>
                    </ul>
                </div>
            </section>

            {/* Last Year Toppers */}
            <section className="py-16 px-8 bg-[url('/images/overlay.png')]
               bg-cover bg-center bg-blend-overlay">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-red-800 p-8 rounded-xl bg-[url('/images/overlay.png')]
               bg-cover bg-center bg-blend-overlay">
                        <h2 className="text-3xl font-bold text-center uppercase text-school-secondary mb-8">
                            Topper of the Year 2025 to 2026
                        </h2>
                        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-10">
                            {toppers.map((t, i) => (
                                <div
                                    key={i}
                                    className="bg-school-secondary p-6 rounded-xl shadow-lg text-center hover:shadow-2xl transition"
                                >
                                    <div
                                        className="mx-auto h-32 w-32 rounded-full overflow-hidden border-4 border-yellow-400 mb-4">
                                        <img
                                            loading={"lazy"}
                                            src={t.image}
                                            alt={t.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <h3 className="text-xl font-bold text-red-800">{t.name}</h3>
                                    <p className="text-yellow-600 font-semibold">{t.mark}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Achievements */}
            <section className="px-6 py-16 bg-red-800 bg-[url('/images/overlay.png')]
               bg-cover bg-center bg-blend-overlay">
                <div className="max-w-7xl mx-auto">
                    <h2 className="mb-12 text-3xl font-bold text-center text-school-secondary uppercase tracking-wide">
                        Achievements
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-center gap-8">
                        {[
                            {
                                icon: "🏆",
                                title: "Scouts & Guides Excellence",
                                description:
                                    "Our Kalam Scouts and Guides Group is officially registered under the Bharat Scouts and Guides, functioning under the Thirumangalam Scout District, Tamil Nadu. This registration reflects our school’s strong commitment to structured youth development and national service.",
                            },
                            {
                                icon: "🧗",
                                title: "National-Level Adventure Participation",
                                description: "A total of 15 Scouts from our school have successfully participated in National-Level Adventure Scouts programmes, showcasing courage, endurance, teamwork, and leadership skills at a national platform.",
                            },
                            {
                                icon: "🏅",
                                title: "Governor Award Achievement",
                                description:
                                    "Our institution has achieved a remarkable milestone with 24 Scouts and 24 Guides earning the prestigious Governor Award. These students were directly awarded certificates by the Hon’ble Governor of Tamil Nadu, marking proud moment for our school and the entire Scouts and Guides fraternity.",
                            },
                            {
                                icon: "🌟",
                                title: "District-Level Excellence",
                                description:
                                    "More than 70 students from our school have actively participated and excelled in District-Level Scouts and Guides programmes, demonstrating consistent involvement in community service, leadership training, and character-building activities.",
                            },
                            {
                                icon: "🌱",
                                title: "Building Responsible Citizens",
                                description:
                                    "Through Scouts and Guides, our school continues to nurture students into responsible citizens, confident leaders, and socially committed individuals, upholding the motto of service before self.",
                            },
                        ].map((item, i) => (
                            <div
                                key={i}
                                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition"
                            >
                                <div className="flex items-center mb-4">
                                    <div className="text-3xl mr-3">{item.icon}</div>
                                    <h3 className="text-lg font-semibold text-red-800">
                                        {item.title}
                                    </h3>
                                </div>

                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Parents Review Carousel */}
            <section className="bg-[url('/images/overlay.png')]
               bg-cover bg-center bg-blend-overlay py-16 px-8 text-center text-white">
                <div className="bg-red-800 p-8 rounded-xl">
                    <h2 className="mb-6 text-3xl font-bold uppercase text-school-secondary">
                        What Parents Say
                    </h2>
                    <div className="relative mx-auto max-w-3xl">
                        <div className="rounded-lg bg-school-secondary p-6 shadow-lg">
                            <p className="italic text-red-900 text-lg">{reviews[current].text}</p>
                        </div>
                        <div className="mt-4 flex justify-center gap-2">
                            {reviews.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrent(idx)}
                                    className={`h-3 w-3 rounded-full ${
                                        idx === current ? "bg-school-secondary" : "bg-white/50"
                                    }`}
                                ></button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Gallery */}
            <section className="px-8 py-16 bg-[url('/images/overlay.png')]
               bg-cover bg-center bg-blend-overlay">
                <div className="max-w-7xl mx-auto">
                    <h2 className="mb-8 text-3xl text-center font-bold text-red-800 uppercase">
                        Gallery
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            "/images/gallery/1.JPG",
                            "/images/gallery/3.jpg",
                            "/images/gallery/5.jpg",
                            "/images/gallery/7.JPG",
                            "/images/gallery/9.JPG",
                            "/images/gallery/11.JPG",
                            "/images/gallery/13.JPG",
                            "/images/gallery/14.JPG",
                        ].map((url, i) => (
                            <div
                                key={i}
                                className="aspect-square rounded-lg bg-cover bg-center shadow hover:scale-105 transition"
                                style={{backgroundImage: `url(${url})`}}
                            ></div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact CTA */}
            <section className="bg-red-800 py-20 text-center bg-[url('/images/overlay.png')]
               bg-cover bg-center bg-blend-overlay">
                <h2 className="text-3xl font-bold text-school-secondary uppercase md:text-4xl">
                    Ready to Learn More?
                </h2>
                <p className="mt-4 text-school-secondary max-w-2xl mx-auto">
                    Reach out to our admissions team to schedule a visit or ask any questions.
                </p>
                <Link to={"/contact"}>
                    <Button
                        type="button"
                        className="mt-8 bg-school-secondary text-red-800 text-xl px-6 py-3 font-bold rounded-lg hover:bg-gray-50 transition">
                        Contact Us
                    </Button>
                </Link>
            </section>
        </main>
    );
}
