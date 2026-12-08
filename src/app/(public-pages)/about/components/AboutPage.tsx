
'use client'
import Container from '../../invenka/components/LandingContainer'
import NavigationBar from '../../invenka/components/NavigationBar'
import LandingFooter from '../../invenka/components/LandingFooter'
import AboutHero from './AboutHero'
import AboutValues from './AboutValues'
import AboutStory from './AboutStory'
import { statistics } from '../data/aboutData'

const AboutPage = () => {
    return (
        <main className="text-base bg-gray-50">
            <NavigationBar />

            {/* ===================== ABOUT HERO ===================== */}

            <div className="relative overflow-hidden">
                <section className="relative z-10 pt-10 sm:pt-11 ">
                    <Container>
                        <AboutHero/>
                        <AboutValues />
                    </Container>
                </section>
            {/* ===================== ABOUT CONTENT ===================== */}
               <section className=" w-full relative z-10 bg-gray-100">
                    <Container> 
                        <AboutStory />
                    </Container>
                </section> 
                {/* ===================== INVENKA BY THE NUMBERS ===================== */}

                <section className="bg-white pt-7 sm:pt-8 md:pt-10">
                  <Container>
                    {/* Section Heading */}

                    <div className="mb-9">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                            <span className="text-primary">The numbers {' '}</span>
                            of Invenka
                        </h2>
                    </div>

                    {/* Statistics Cards */}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {statistics.map((statistic) => (
                                            <div
                                                key={statistic.label}
                                                className="flex min-h-[190px] flex-col justify-center rounded-2xl bg-gray-100 p-6 sm:min-h-[215px] sm:p-8"
                                            >
                                                <p className="text-4xl font-bold tracking-tight text-primary sm:text-5xl">
                                                    {statistic.number}
                                                </p>

                                                <h3 className="mt-2 text-lg font-semibold text-gray-800 sm:text-xl">
                                                    {statistic.label}
                                                </h3>
                                            </div>
                                        ))}
                                    </div>
                                </Container>
                            </section>
                </div>
            <LandingFooter />
        </main>
    )
}

export default AboutPage
