'use client'

import Breadcrumb from '@/components/invenka/shared/Breadcrumb'
import Container from '../../invenka/components/LandingContainer'

const BlogHero = () => {
    return (
        <section className="bg-gray-50 pt-20 pb-12">
            <Container>
                 <Breadcrumb
                        items={[
                            { label: 'Home', href: '/invenka' },
                            { label: 'Resources', href: '/#' },
                            { label: 'Blog', href: '/#' },
                        ]}
                    />
                <div className="mx-auto max-w-8xl text-center">
                    <h1 className="mt-4 text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                        Practical ideas for better inventory management.
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
                        Insights, guides, and practical ideas to help your
                        team organize, track, and manage everything your
                        business owns.
                    </p>
                </div>
            </Container>
        </section>
    )
}

export default BlogHero