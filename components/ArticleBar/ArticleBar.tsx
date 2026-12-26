import * as React from 'react';
import css from "./homepage.module.css";
import Link from "next/link";
import type {ArticleDate as ArticleDateValue} from "../../articles/articleDate";
import {ArticleDate} from "../ArticleDate/ArticleDate";

type ArticleListItem = {
    title: string
    slug: string
    preheader: string | null
    date: ArticleDateValue | null
}

type Props = {
    articles: Array<ArticleListItem>
}

export const ArticleBar = (props: Props) => {
    return (
        <div className={css.newsBox}>
            <h2><Link href="/novinky/1/">Novinky</Link></h2>
            {props.articles.map((article, idx) => {
                return (
                    <div key={idx} className={css.newsBoxItem}>
                        <h3>
                            <Link href={"/clanek/" + article.slug + "/"}>{article.title}</Link>
                        </h3>
                        <ArticleDate date={article.date}/>
                        <p>{article.preheader}</p>
                    </div>
                )
            })}
        </div>
    );
};
