import Container from './LandingContainer'
import Button from '@/components/ui/Button'
import AuroraBackground from './AuroraBackground'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaXTwitter,
} from 'react-icons/fa6'
import {
    featureItems,
    solutionItems,
    industriesItems,
    resourceItems,
    cta,
    footer,
} from '../data/landingData'

const getFooterHref = (link: string) => {
    const allItems = [
        ...featureItems,
        ...solutionItems,
        ...industriesItems,
        ...resourceItems,
    ]

    const item = allItems.find((item) => item.title === link)

    return item?.href || '#'
}
const LandingFooter = () => {
    const router = useRouter()

    return (
        <div id="footer" className="relative z-20 w-full">
            {/* ===================== CTA ===================== */}

            <div className="w-full py-10 md:py-20">
                <AuroraBackground
                    className="w-full"
                    auroraClassName="w-full"
                >
                    <Container>
                        <motion.div
                            initial={{ opacity: 0.0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 0.3,
                                duration: 0.3,
                                ease: 'easeInOut',
                            }}
                            className="relative flex flex-col items-center justify-center gap-4 px-8 py-20 text-center"
                        >
                            <h2 className="text-3xl md:text-5xl">
                                {cta.title}
                            </h2>

                            <p className="mx-auto mt-4 max-w-[450px]">
                                {cta.text}
                            </p>

                            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                                <Button
                                    variant="solid"
                                    onClick={() => router.push('/#')}
                                >
                                    Start Free Trial
                                </Button>

                                <Button
                                    onClick={() => router.push('/#')}
                                >
                                    Sign in
                                </Button>
                            </div>
                        </motion.div>
                    </Container>
                </AuroraBackground>
            </div>

            {/* ===================== FOOTER ===================== */}

            <footer className="w-full bg-gray-100">
                {/* ===================== STAGE 1 ===================== */}

                <Container>
                    <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 sm:gap-x-8 md:grid-cols-4 md:py-16 lg:grid-cols-5 lg:gap-12">
                        {/* Footer columns */}
                        {footer.columns.map((column) => (
                            <div key={column.title}>
                                <h6 className="mb-5 text-base font-bold heading-text">
                                    {column.title}
                                </h6>

                                <ul className="flex flex-col gap-4 text-[14px]">
                                    {column.links.map((link) => (
                                        <li key={link}>
                                            <Link href={getFooterHref(link)}
                                                className="text-sm text-muted transition-colors duration-150 hover:text-primary"
                                                >
                                                    {link}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </Container>

                {/* ===================== STAGE 2 ===================== */}

                <div className="border-t border-gray-300 bg-gray-200">
                    <Container>
                        <div className="flex flex-col-2 gap-10 py-8 md:flex-row md:items-center md:justify-left">
                            {/* Brand / company info */}
                            <div className="flex flex-col gap-2">
                                <Link
                                    href="/"
                                    className="inline-flex items-center"
                                >
                                    <img
                                        src="/img/logo/invenka logo-png.png"
                                        width={140}
                                        height={50}
                                        alt="Invenka"
                                        className="h-auto w-[110px] sm:w-[120px]"
                                    />
                                </Link>
                            </div>

                            {/* Company / policy links */}
                            <div>
                                    <div className='font-bold '>
                                        London, United Kingdom 
                                    </div>
                                    <div className='font-bold'>
                                        @ ZOFAX
                                    </div>
                                    <div className='flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-muted'>
                                        <Link
                                            href="#"
                                            className="transition-colors hover:text-primary"
                                        >
                                            Privacy Policy
                                        </Link>

                                        <span className="text-gray-500 ">.</span>

                                        <Link
                                            href="#"
                                            className="transition-colors hover:text-primary"
                                        >
                                            Terms of Service
                                        </Link>

                                        <span className="text-gray-500">.</span>

                                        <Link
                                            href="#"
                                            className="transition-colors hover:text-primary"
                                        >
                                            Cookie Policy
                                        </Link>

                                        <span className="text-gray-500">.</span>

                                        <Link
                                            href="#"
                                            className="transition-colors hover:text-primary"
                                        >
                                            Copyright Policy
                                        </Link>

                                        <span className="text-gray-500">.</span>

                                        <Link
                                            href="#"
                                            className="transition-colors hover:text-primary"
                                        >
                                            Resource Guidelines
                                        </Link>

                                        <span className="text-gray-500">.</span>

                                        <Link
                                            href="#"
                                            className="transition-colors hover:text-primary"
                                        >
                                            GDPR information
                                        </Link>

                                        <span className="text-gray-500">.</span>

                                        <Link
                                            href="#"
                                            className="transition-colors hover:text-primary"
                                        >
                                            Cancelation Policy
                                        </Link>

                                        <span className="text-gray-500">.</span>

                                        <Link
                                            href="#"
                                            className="transition-colors hover:text-primary"
                                        >
                                            Refund Policy
                                        </Link>

                                        <span className="text-gray-500">.</span>

                                        <Link
                                            href="#"
                                            className="transition-colors hover:text-primary"
                                        >
                                            Cookies Preferences
                                        </Link>
                                    </div>
                            </div>
                        </div>
                    </Container>
                </div>

                {/* ===================== STAGE 3 ===================== */}

                <div className="border-t border-gray-200 bg-gray-50">
                    <Container>
                        <div className="flex flex-col gap-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
                            <p>
                                © {footer.company}. All Rights Reserved.
                            </p>

                            <div className="flex flex-wrap items-center gap-5">
                            <span>Follow Us</span>

                            <Link
                                href="#"
                                aria-label="Facebook"
                                className="transition-colors hover:text-primary"
                            >
                                <FaFacebookF size={18} />
                            </Link>

                            <Link
                                href="#"
                                aria-label="X"
                                className="transition-colors hover:text-primary"
                            >
                                <FaXTwitter size={18} />
                            </Link>

                            <Link
                                href="#"
                                aria-label="Instagram"
                                className="transition-colors hover:text-primary"
                            >
                                <FaInstagram size={18} />
                            </Link>

                            <Link
                                href="#"
                                aria-label="YouTube"
                                className="transition-colors hover:text-primary"
                            >
                                <FaYoutube size={19} />
                            </Link>
                        </div>

                        </div>
                    </Container>
                </div>
            </footer>
        </div>
    )
}

export default LandingFooter