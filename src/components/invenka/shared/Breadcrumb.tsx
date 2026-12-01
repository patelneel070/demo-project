'use client'

import Link from 'next/link'
import { TbChevronRight, TbHome } from 'react-icons/tb'

type BreadcrumbItem = {
    label: string
    href?: string
}

type BreadcrumbProps = {
    items: BreadcrumbItem[]
}

const Breadcrumb = ({ items }: BreadcrumbProps) => {
    return (
        <nav
            aria-label="Breadcrumb"
            className="flex items-center text-sm font-medium"
        >
            {items.map((item, index) => {
                const isLast = index === items.length - 1

                return (
                    <div key={`${item.label}-${index}`} className="flex items-center">
                        {index > 0 && (
                            <TbChevronRight
                                className="mx-2 h-4 w-4 text-gray-400"
                            />
                        )}

                        {item.href && !isLast ? (
                            <Link
                                href={item.href}
                                className="text-gray-500 transition-colors hover:text-[#2a7f7a]"
                            >
                                {index === 0 && (
                                    <TbHome className="mr-1 inline-block h-4 w-4" />
                                )}
                                {item.label}
                            </Link>
                        ) : (
                            <span className="text-gray-900">
                                {item.label}
                            </span>
                        )}
                    </div>
                )
            })}
        </nav>
    )
}

export default Breadcrumb