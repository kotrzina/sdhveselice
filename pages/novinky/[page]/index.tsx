import * as React from 'react';
import {getArticles, isRaceArticle} from "../../../articles/ArticleList";
import {type ArticleDate as ArticleDateValue, formatArticleDate} from "../../../articles/articleDate";
import {ArticleDate} from "../../../components/ArticleDate/ArticleDate";
import Link from "next/link"
import {Col, Image, Pagination, Row} from 'react-bootstrap';
import {GetStaticPathsResult, GetStaticPropsContext, GetStaticPropsResult} from "next";
import listStyle from './pageList.module.css'
import {Seo} from "../../../components/Seo/Seo";

const itemsPerPage = 10
// thumbnails visible without scrolling; the rest is lazy-loaded
const eagerThumbnails = 2

type ArticleListItem = {
    title: string
    slug: string
    image: string
    preheader: string | null
    date: ArticleDateValue | null
}

type Props = {
    page: number
    pagesCount: number
    articles: Array<ArticleListItem>
};

const ArticleListPage = (props: Props) => {
    function getArticleLink(article: ArticleListItem): string {
        return '/clanek/' + article.slug + '/'
    }

    return <>
        <Row className={'articleList'}>
            <Col lg={10}>
                <Seo
                    title={`Seznam novinek #${props.page} | SDH Veselice`}
                    description={`Novinky ze života SDH Veselice: pozvánky, výsledky soutěží a fotky z akcí. Strana ${props.page}.`}
                    path={`/novinky/${props.page}/`}
                />
                <h1>Novinky</h1>
                <div>
                    {props.articles.map((article, k) => {
                        return (
                            <div key={k} className={listStyle.article}>
                                <Row>
                                    <Col lg={4}>
                                        <Link href={getArticleLink(article)} passHref>
                                            <Image alt={"Ilustrační obrázek pro " + article.title} src={article.image} thumbnail width={"100%"}
                                                   loading={k < eagerThumbnails ? undefined : "lazy"} decoding="async"/>
                                        </Link>
                                    </Col>
                                    <Col lg={8}>
                                        <Link href={getArticleLink(article)}>
                                            <h2>{article.title}</h2>
                                        </Link>
                                        <ArticleDate date={article.date}/>
                                        <p>{article.preheader}</p>
                                    </Col>
                                </Row>
                            </div>
                        );
                    })}
                </div>
            </Col>
        </Row>
        <Row>
            <Col lg={12}>
                <Pagination id={'pag'}>
                    {Array.from({length: props.pagesCount}, (v, k) => k + 1).map(ia => {
                        return (
                            <Pagination.Item key={ia} as={Link} href={'/novinky/' + ia + '/'} active={ia === props.page}>
                                {ia}
                            </Pagination.Item>
                        );
                    })}
                </Pagination>
            </Col>
        </Row>
    </>;
};

function calculatePagesCount(): number {
    const itemsCount = getArticles().length
    return Math.ceil(itemsCount / itemsPerPage)
}

export async function getStaticProps(context: GetStaticPropsContext): Promise<GetStaticPropsResult<Props>> {
    if (context.params === undefined) {
        throw new Error("could not find context parameters")
    }

    const page = Number(context.params.page)
    const articles = getArticles().slice((page - 1) * itemsPerPage, page * itemsPerPage).map(article => {
        return {
            title: article.getTitle(),
            slug: article.getSlug(),
            image: article.getImage(),
            preheader: article.getPreheader(),
            date: isRaceArticle(article) ? null : formatArticleDate(article.getPublishDate()),
        }
    })

    return {
        props: {
            page: page,
            pagesCount: calculatePagesCount(),
            articles: articles,
        },
    }
}

export async function getStaticPaths(): Promise<GetStaticPathsResult> {
    const pagesCount = calculatePagesCount()
    const paths = Array.from({length: pagesCount}, (v, k) => {
        return {
            params: {
                page: (k + 1).toString()
            }
        }
    })

    return {
        paths: paths,
        fallback: false,
    };
}


export default ArticleListPage
