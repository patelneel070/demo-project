
import Image from 'next/image'
import Link from 'next/link'
import { aboutHero } from '../data/aboutData'
import Container from '@/components/shared/Container'
import Breadcrumb from '@/components/invenka/shared/Breadcrumb'

const AboutHero = () => {
    return (
        <Container>
            <section className="bg--gray-50 w-full pt-8 sm:pt-8">
            <div className="mx-auto max-w-7xl">
                 <Breadcrumb items={[
                            { label: 'Home', href: '/invenka' },
                            { label: 'About us' },
                        ]} />

                {/* Page Heading */}
                <div className="mb-8 text-center py-4 ">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        About <span className="text-[#2a7f7a]">Invenka</span>
                    </h1>
                </div>

                {/* Hero Panel */}
                <div className="grid items-center gap-10 overflow-hidden rounded-3xl lg:grid-cols-2 lg:gap-12 border border-gray-200 bg-[#b2d8d8] px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">

                    {/* Left Content */}
                    <div className="max-w-xl">

                        <h2 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-[42px]">
                            A simpler way to stay in{' '}
                            <span className="text-[#2a7f7a]">
                                control
                            </span>{' '}
                            of your inventory.
                        </h2>

                        <p className="mt-5 text-base leading-7 text-gray-600">
                            {aboutHero.description}
                        </p>

                        {/* Highlights */}
                        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-gray-700">
                            <span className="flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-[#2a7f7a]" />
                                Simple Organization
                            </span>

                            <span className="flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-[#2a7f7a]" />
                                Better Visibility
                            </span>

                            <span className="flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-[#2a7f7a]" />
                                Easy Management
                            </span>
                        </div>

                        {/* Buttons */}
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                href="/sign-up"
                                className="inline-flex items-center justify-center rounded-lg bg-[#2a7f7a] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1f6662]"
                            >
                                {aboutHero.primaryCta}
                            </Link>

                            <Link
                                href="/features"
                                className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition-colors hover:border-[#2a7f7a] hover:text-[#2a7f7a]"
                            >
                                {aboutHero.secondaryCta}
                            </Link>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="relative min-h-[260px] overflow-hidden rounded-2xl border border-white bg-white shadow-sm sm:min-h-[340px] lg:min-h-[390px]">
                        <Image
                            src="/img/invenka/hero/hero-light.png"
                            alt="Invenka inventory management dashboard"
                            fill
                            priority
                            className="object-contain p-3"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                    </div>

                </div>
            </div>
        </section>
        </Container> 
    )
}

export default AboutHero
