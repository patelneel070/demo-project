'use client'

import NavigationBar from '../../invenka/components/NavigationBar'
import LandingContainer from '../../invenka/components/LandingContainer'
import LandingFooter from '../../invenka/components/LandingFooter'
import {
    glossaryTerms,
    glossaryLetters,
} from '../data/glossaryData'

const GlossaryLanding = () => {
    return (
        <main className="bg-white">
            <NavigationBar />

            {/* Hero */}
            <section className="bg-gray-50 py-4 text-center lg:py-24">
                <LandingContainer>
                    <div className="flex min-h-[460px] flex-col items-center justify-center sm:py-20">
                        <div className="flex flex-col items-center">
                            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">
                                Invenka Glossary
                            </p>

                            <h1 className="heading-text max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                                Inventory terms,
                                <span className="text-primary">
                                    {' '}made simple.
                                </span>
                            </h1>

                            <p className="text-muted mt-6 max-w-xl text-base leading-7 sm:text-lg">
                                Understand the most common inventory management
                                terms with simple explanations that are easy to
                                understand and use.
                            </p>
                        </div>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                        {glossaryLetters.map((letter) => (
                            <a
                                key={letter}
                                href={`#letter-${letter}`}
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-300 bg-white text-sm font-semibold heading-text transition-colors hover:border-primary hover:bg-primary hover:text-white"
                            >
                                {letter}
                            </a>
                        ))}
                    </div>
                </LandingContainer>
            </section>

            {/* Glossary terms */}
            {glossaryLetters.map((letter, index) => {
                const terms = glossaryTerms.filter(
                    (term) => term.letter === letter,
                )

                return (
                    <section
                        key={letter}
                        id={`letter-${letter}`}
                        className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}
                    >
                        <LandingContainer>
                            <div className="py-14 sm:py-16 lg:py-20">
                                {/* Letter heading */}
                                <div className="flex items-center gap-5">
                                    <div className="flex h-15 w-15 shrink-0 items-center justify-center rounded-xl bg-primary text-xl font-bold text-white">
                                        {letter}
                                    </div>

                                    <div className="h-px flex-1 bg-gray-200" />
                                </div>

                                {/* Terms */}
                                <div className="mt-8 grid gap-x-12 gap-y-10 sm:grid-cols-2">
                                    {terms.map((term) => (
                                        <div key={term.term}>
                                            <h3 className="heading-text text-lg font-semibold">
                                                {term.term}
                                            </h3>

                                            <p className="text-muted mt-2 max-w-xl text-sm leading-6 sm:text-base">
                                                {term.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </LandingContainer>
                    </section>
                )
            })}
            <LandingFooter />
        </main>
    )
}

export default GlossaryLanding