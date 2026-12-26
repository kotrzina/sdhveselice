import {Article} from "./Article";

/**
 * All articles, discovered at build time: every articles/ArticleYYYYMMDD.tsx
 * file is loaded automatically and must export a class named like the file.
 */
const articleModules = require.context("./", false, /^\.\/Article\d{8}\.tsx$/)

const ArticleList: Array<Article> = articleModules.keys().map((key: string) => {
    const name = key.replace(/^\.\//, "").replace(/\.tsx$/, "")
    const ArticleClass = articleModules(key)[name] as (new () => Article) | undefined
    if (typeof ArticleClass !== "function") {
        throw new Error(`${key} must export a class named ${name}`)
    }
    return new ArticleClass()
})

const slugs = new Set<string>()
ArticleList.forEach(article => {
    const slug = article.getSlug()
    if (slugs.has(slug)) {
        throw new Error(`duplicate article slug "${slug}"`)
    }
    slugs.add(slug)
})

/**
 * Returns articles sorted by publish date, newest first
 */
export function getArticles(): Array<Article> {
    // reversed first: on equal dates the later file wins, so a report comes before its invitation
    return [...ArticleList].reverse().sort((a, b) => b.getPublishDate().getTime() - a.getPublishDate().getTime());
}

/**
 * Tells whether the article holds results of the firefighters competition in Veselice (1996-2010).
 * These are the articles published on or before 2013-07-11. Their publish dates are artificial
 * (they only set the order), so they must not be shown.
 */
export function isRaceArticle(article: Article): boolean {
    return article.getPublishDate() <= new Date(2013, 6, 11)
}

/**
 * Returns list of articles related with firefighters competition in Veselice
 */
export function getRacesArticles(): Array<Article> {
    return getArticles().filter(isRaceArticle)
}

/**
 * Returns one article based on slug
 * Throws error if article does not exist (should never happen)
 */
export function getArticleBySlug(slug: string): Article {

    const article = ArticleList.find(article => article.getSlug() === slug)

    if (article === undefined) {
        throw new Error("could not find article with slug `" + slug + "`")
    }

    return article
}
