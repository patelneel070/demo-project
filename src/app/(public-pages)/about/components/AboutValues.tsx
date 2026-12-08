
import Container from '../../invenka/components/LandingContainer'
import { aboutValues } from '../data/aboutData'

const AboutValues = () => {
    return (
        <section className="bg-gray-50 pt-10 pb-5 sm:pt-12 sm:pb-6 md:pt-14 md:pb-8">
            <Container>
                {/* Section Introduction */}

                <div className="mx-auto max-w-3xl text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                        {aboutValues.eyebrow}
                    </p>

                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        {aboutValues.title}
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg">
                        {aboutValues.description}
                    </p>
                </div>

                {/* Three Value Columns */}

                <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
                    {aboutValues.values.map((value, index) => (
                        <div
                            key={value.number}
                            className="flex flex-col items-center text-center"
                        >
                            {/* Icon */}

                            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gray-200 bg-white text-primary">
                                {index === 0 && (
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <rect x="3" y="3" width="8" height="8" rx="1" />
                                        <rect x="13" y="3" width="8" height="8" rx="1" />
                                        <rect x="3" y="13" width="8" height="8" rx="1" />
                                        <rect x="13" y="13" width="8" height="8" rx="1" />
                                    </svg>
                                )}

                                {index === 1 && (
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
                                        <circle cx="12" cy="12" r="3" />
                                    </svg>
                                )}

                                {index === 2 && (
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M4 21v-7" />
                                        <path d="M4 10V3" />
                                        <path d="M12 21v-9" />
                                        <path d="M12 8V3" />
                                        <path d="M20 21v-5" />
                                        <path d="M20 12V3" />
                                        <path d="M2 14h4" />
                                        <path d="M10 8h4" />
                                        <path d="M18 16h4" />
                                    </svg>
                                )}
                            </div>

                            {/* Content */}

                            <h3 className="mt-5 text-lg font-semibold text-gray-900 sm:text-xl">
                                {value.title}
                            </h3>

                            <p className="mt-2 max-w-sm text-sm leading-6 text-muted sm:text-base">
                                {value.description}
                            </p>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    )
}

export default AboutValues
