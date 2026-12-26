import * as React from 'react';
import {getRacesArticles} from "../../articles/ArticleList";
import {Col, Row} from "react-bootstrap";
import Link from "next/link"
import {Seo} from "../../components/Seo/Seo";
import {GetStaticPropsResult} from "next";

type Props = {
    articles: Array<{
        title: string
        slug: string
    }>
}

const Races = (props: Props) => {
    return (
        <Row>
            <Col lg={12}>
                <Seo
                    title="Závody ve Veselici | SDH Veselice"
                    description="Výsledky závodů v požárním útoku, které sbor pořádal ve Veselici v letech 1996 až 2010."
                    path="/zavody/"
                />

                <div className={'contentCard'}>
                    <h1>Závody ve Veselici</h1>

                    <p>
                        Od roku 1996 do roku 2010 pořádal sbor dobrovolných hasičů z Veselice závody v požárním sportu družstev.
                        Konkrétní disciplínou byl požární útok.
                        Některé z ročníků byly dokonce zařazeny do prestižní soutěže Velké ceny Blanenska v požárním útoku.
                    </p>

                    <h2>Výsledky jednotlivých ročníků:</h2>
                    <ul>
                        {props.articles.map((article, idx) => {
                            return (
                                <li key={idx}>
                                    <Link href={"/clanek/" + article.slug + "/"}>
                                        {article.title}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </Col>
        </Row>
    );
};

export default Races

export async function getStaticProps(): Promise<GetStaticPropsResult<Props>> {
    const articles = getRacesArticles().map(article => {
        return {
            title: article.getTitle(),
            slug: article.getSlug(),
        }
    })

    return {
        props: {
            articles: articles,
        },
    }
}
