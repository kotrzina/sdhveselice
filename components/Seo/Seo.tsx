import * as React from 'react';
import Head from "next/head";

// Production origin; scripts/out-pages.mjs has its own copy and check-seo.mjs fails if they differ
export const SITE_URL = 'https://sdhveselice.cz'

type Props = {
    // full page title, including the "| SDH Veselice" suffix
    title: string
    description: string
    // URL path with a trailing slash; null for a page without its own URL (404), which is then not indexed
    path: string | null
    // path of an image in public/
    image?: string
    type?: 'website' | 'article'
    // ISO date
    publishedTime?: string
}

/**
 * Everything search engines and share previews read from the page head. Every page renders it exactly once.
 * The tags must stay direct children of Head and keep their keys, otherwise next/head does not deduplicate them.
 */
export const Seo = ({
    title,
    description,
    path,
    image = '/gallery/okrsek_2026/thumb.webp',
    type = 'website',
    publishedTime,
}: Props) => {
    const url = path === null ? null : SITE_URL + path

    return (
        <Head>
            <title key="title">{title}</title>
            <meta key="description" name="description" content={description}/>
            <meta key="og:title" property="og:title" content={title}/>
            <meta key="og:description" property="og:description" content={description}/>
            <meta key="og:type" property="og:type" content={type}/>
            <meta key="og:image" property="og:image" content={SITE_URL + image}/>
            <meta key="og:site_name" property="og:site_name" content="SDH Veselice"/>
            <meta key="og:locale" property="og:locale" content="cs_CZ"/>
            <meta key="twitter:card" name="twitter:card" content="summary_large_image"/>
            {url !== null && <link key="canonical" rel="canonical" href={url}/>}
            {url !== null && <meta key="og:url" property="og:url" content={url}/>}
            {url === null && <meta key="robots" name="robots" content="noindex"/>}
            {publishedTime !== undefined &&
                <meta key="article:published_time" property="article:published_time" content={publishedTime}/>}
        </Head>
    )
};
