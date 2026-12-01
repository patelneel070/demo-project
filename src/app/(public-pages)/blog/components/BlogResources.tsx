'use client'

import { blogResources } from '../data/BlogData'

const BlogResources = () => {
    return (
        <section className="bg-white py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <span className="text-sm font-semibold uppercase tracking-[0.15em] text-[#2a7f7a]">
                        Free Resources
                    </span>

                    <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                        Tools to help your team work smarter
                    </h2>

                    <p className="mt-4 text-gray-600">
                        Download practical resources and tools to improve
                        inventory management.
                    </p>
                </div>

                <div className="mt-10 grid gap-5 md:grid-cols-3">
                    {blogResources.map((resource) => (
                        <div
                            key={resource.type}
                            className="rounded-xl border border-gray-200 bg-gray-50 p-6 transition-all hover:border-[#2a7f7a]/30 hover:shadow-md"
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wide text-[#2a7f7a]">
                                        {resource.type}
                                    </p>

                                    <h3 className="mt-2 text-lg font-semibold text-gray-900">
                                        Download {resource.title}
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        {resource.size}
                                    </p>
                                </div>

                                <span className="text-xl text-[#2a7f7a]">
                                    ↓
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default BlogResources