
import Container from '../../invenka/components/LandingContainer'
import { aboutStory } from '../data/aboutData'

const AboutStory = () => {
    return (
        <section className="bg-gray-100 py-6 sm:py-10 md:py-14">
            <Container>
                {/* Section Introduction */}

                <div className="mx-auto max-w-3xl text-center">
                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Our Mission & Story
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg">
                        Discover the thinking behind Invenka and our approach
                        to making inventory management simpler.
                    </p>
                </div>

                {/* Mission and Story Cards */}

                <div className="mx-auto mt-10 max-w-6xl space-y-5 sm:mt-12">

                    {/* Our Mission */}

                    <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-subtle text-primary">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="23"
                                height="23"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M4 21V5" />
                                <path d="M4 5c5-4 10 4 16 0v11c-6 4-11-4-16 0" />
                            </svg>
                        </div>

                        <h3 className="mt-5 text-xl font-semibold text-gray-900">
                            Our Mission
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                            {aboutStory.paragraphs[0]}
                        </p>
                    </div>

                    {/* Our Story */}

                    <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-subtle text-primary">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="23"
                                height="23"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M12 3a7 7 0 0 0-4 12.7c.5.4 1 1.1 1 1.8h6c0-.7.5-1.4 1-1.8A7 7 0 0 0 12 3Z" />
                                <path d="M9 21h6" />
                                <path d="M10 18h4" />
                            </svg>
                        </div>

                        <h3 className="mt-5 text-xl font-semibold text-gray-900">
                            Our Story
                        </h3>

                        <div className="mt-3 space-y-3 text-sm leading-7 text-muted sm:text-base">
                            {aboutStory.paragraphs.slice(1).map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>
                    </div>

                </div>
            </Container>
        </section>
    )
}

export default AboutStory
