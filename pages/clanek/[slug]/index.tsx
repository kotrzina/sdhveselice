import {getArticleBySlug, getArticles, isRaceArticle} from "../../../articles/ArticleList";
import {type ArticleDate as ArticleDateValue, formatArticleDate} from "../../../articles/articleDate";
import {GetStaticPathsResult, GetStaticPropsContext, GetStaticPropsResult} from "next";
import {Col, Row} from "react-bootstrap";
import Head from "next/head";
import * as React from "react";
import {useRef} from "react";
import Lightbox from "../../../components/Lightbox/Lightbox";
import {ArticleDate} from "../../../components/ArticleDate/ArticleDate";


type Props = {
    title: string
    date: ArticleDateValue | null
    content: string
};

const ArticlePage = (props: Props) => {
    const contentRef = useRef<HTMLDivElement>(null);

    return (
        <>
            <Head>
                <title>{`${props.title} | SDH Veselice`}</title>
            </Head>
            <Row>
                <Col lg={12}>
                    <h1>{props.title}</h1>
                    <ArticleDate date={props.date}/>
                </Col>
            </Row>
            <Row>
                <Col lg={12}>
                    <div ref={contentRef} className={'articleContent'} dangerouslySetInnerHTML={{__html: props.content}}/>
                    <Lightbox containerRef={contentRef}/>
                </Col>
            </Row>
        </>
    );
};

export default ArticlePage

/**
 * Returns article props base on slug
 * All slugs are generated in the getStaticPaths function
 */
export async function getStaticProps(context: GetStaticPropsContext): Promise<GetStaticPropsResult<Props>> {
    if (context.params === undefined) {
        throw new Error("could not find context parameters")
    }

    const {slug} = context.params
    const article = getArticleBySlug(slug as string)

    const {renderToStaticMarkup} = await import('react-dom/server');
    const renderedContent = renderToStaticMarkup(article.getContent())

    return {
        props: {
            title: article.getTitle(),
            date: isRaceArticle(article) ? null : formatArticleDate(article.getPublishDate()),
            content: renderedContent,
        },
    }
}

/**
 * Function generates all possible paths (articles)
 */
export async function getStaticPaths(): Promise<GetStaticPathsResult> {
    const paths = getArticles().map(article => {
        return {
            params: {
                slug: article.getSlug(),
            }
        }
    })

    return {
        paths: paths,
        fallback: false,
    };
}
