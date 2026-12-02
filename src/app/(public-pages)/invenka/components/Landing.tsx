'use client'

// Stacks the landing page sections in order.
import NavigationBar from './NavigationBar'
import HeroContent from './HeroContent'
import OtherFeatures from './OtherFeatures'
import LandingFooter from './LandingFooter'
import { hero } from '../data/landingData'

const Landing = () => {
    return (
        <main className="px-4 lg:px-0 text-base bg-gray-50">
            <NavigationBar />
            <div className="relative">
                <HeroContent
                    title={hero.title}
                    highlight={hero.highlight}
                    subtitle={hero.subtitle}
                    primaryCta={hero.primaryCta}
                    secondaryCta={hero.secondaryCta}
                    imageLight={hero.imageLight}
                    imageAlt={hero.imageAlt}
                    benefits={hero.benefits}
                    items={hero.items}
                />
            </div>

            <OtherFeatures />
            <LandingFooter />
        </main>
    )
}

export default Landing