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

/**
 * Returns articles sorted by published day
 */
export function getArticles(): Array<Article> {
    return ArticleList.sort((a, b) => a.getPublishDate() < b.getPublishDate() ? 1 : -1);
}

/**
 * Returns list of articles related with firefighters competition in Veselice
 * Basically articles published before 2013-7-11
 */
export function getRacesArticles(): Array<Article> {
    const threshold = new Date(2013, 7, 11)
    return getArticles().filter(article => {
        return article.getPublishDate() <= threshold
    })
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
