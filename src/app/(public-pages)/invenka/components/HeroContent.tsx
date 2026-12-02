'use client'

import Button from '@/components/ui/Button'
import { motion } from 'framer-motion'
import TextGenerateEffect from './TextGenerateEffect'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import Breadcrumb from '@/components/invenka/shared/Breadcrumb'
type HeroContentProps = {
    title: string
    highlight: string[]
    subtitle: string
    primaryCta: string
    secondaryCta: string
    imageLight: string
    imageAlt: string
    benefits: {
        title: string
        text: string
    }[]
    onSecondaryClick?: () => void
    items?:{ label: string; href?: string }[]
}

const HeroContent = ({
    title,
    highlight,
    subtitle,
    primaryCta,
    secondaryCta,
    imageLight,
    imageAlt,
    benefits,
    onSecondaryClick,
    items,
}: HeroContentProps) => {
    const router = useRouter()

    const handlePlans = () => {
        if (onSecondaryClick) {
            onSecondaryClick()
        } else {
            router.push('/plans')
        }
    }

    return (
        <section
            className="w-full bg-gray-50 font-[var(--font-poppins)]"
        >
            
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-2 lg:px-6">
                 <div className="pt-20">
                    <Breadcrumb
                        items={items}
                    />
                 </div>

                <div className="grid items-center gap-8 pb-8 pt-2 sm:pb-10 sm:pt-3 lg:grid-cols-2 lg:gap-10 lg:pb-22 lg:pt-6 xl:gap-14">
                    
                    {/* ===================== LEFT CONTENT ===================== */}

                    <div className="flex flex-col items-start text-left">

                        <TextGenerateEffect
                            wordClassName="font-heading text-5xl font-bold leading-tight tracking-tight text-gray-900 sm:text-6xl lg:text-6xl xl:text-7xl"
                            words={title}
                            wordsCallbackClass={({ word }) =>
                                highlight.includes(word)
                                    ? 'text-primary'
                                    : ''
                            }
                        />

                        <motion.p
                            initial={{
                                opacity: 0,
                                translateY: 30,
                            }}
                            animate={{
                                opacity: 1,
                                translateY: 0,
                            }}
                            transition={{
                                duration: 0.4,
                                delay: 0.5,
                            }}
                            className="mt-7 max-w-2xl text-lg leading-8 text-muted sm:text-xl sm:leading-9"
                        >
                            {subtitle}
                        </motion.p>

                        {/* ===================== CTA BUTTONS ===================== */}

                        <motion.div
                            initial={{
                                opacity: 0,
                                translateY: 30,
                            }}
                            animate={{
                                opacity: 1,
                                translateY: 0,
                            }}
                            transition={{
                                duration: 0.4,
                                delay: 0.6,
                            }}
                            className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center"
                        >
                            <Button
                                variant="solid"
                                onClick={() => router.push('/#')}
                            >
                                {primaryCta}
                            </Button>

                            <Button onClick={handlePlans}>
                                {secondaryCta}
                            </Button>
                        </motion.div>

                        {/* ===================== BENEFITS ===================== */}

                        <motion.div
                            initial={{
                                opacity: 0,
                                translateY: 20,
                            }}
                            animate={{
                                opacity: 1,
                                translateY: 0,
                            }}
                            transition={{
                                duration: 0.4,
                                delay: 0.8,
                            }}
                            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-500"
                        >
                            {benefits.map((benefit) => (
                                <span
                                    key={benefit.title}
                                    className="flex items-center gap-2"
                                >
                                    <span className="h-2 w-2 rounded-full bg-primary" />
                                    {benefit.title}
                                </span>
                            ))}
                        </motion.div>
                    </div>

                    {/* ===================== RIGHT VISUAL ===================== */}

                    <motion.div
                        initial={{
                            opacity: 0,
                            x: 50,
                        }}
                        animate={{
                            opacity: 1,
                            x: 0,
                        }}
                        transition={{
                            duration: 0.6,
                            delay: 0.3,
                        }}
                        className="relative w-full"
                    >
                        <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
                            <Image
                                src={imageLight}
                                width={1800}
                                height={1080}
                                alt={imageAlt}
                                className="h-auto w-full object-cover"
                                priority
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default HeroContent