import * as React from 'react';
import {Col, Container, Row} from "react-bootstrap";
import footerStyles from "./footer.module.css"
import {Link, LinkList} from './LinkList';
import {useToday} from '../../hooks/useToday';

export const Footer = () => {

    const sdhEmail = 'info@sdhveselice.cz'

    const usefulLinks: Array<Link> = [
        {title: 'Běžecké závody Lesempolem', href: 'https://lesempolem.cz'},
        {title: 'Obec Vavřinec', href: 'https://vavrinec.cz'},
        {title: 'Zdrojové kody - Github', href: 'https://github.com/kotrzina/sdhveselice'},
    ]

    const nearSdh: Array<Link> = [
        {title: 'SDH Vavřinec', href: 'http://sdh.vavrinec.cz/'},
        {title: 'SDH Šošuvka', href: 'http://sdh.sosuvka.cz/'},
    ]

    // The static HTML and the first client render show the build year; the visitor's year follows after hydration.
    const year = useToday()?.slice(0, 4) ?? process.env.BUILD_YEAR

    return (
        <footer className={footerStyles.footer}>
            <Container>
                <Row>
                    <Col lg={4}>
                        <h2>Kontakty</h2>
                        <div className={footerStyles.copy}>
                            <p>
                                Sbor dobrovolných hasičů Veselice
                                <br/>
                                email: <a href={'mailto:' + sdhEmail}>{sdhEmail}</a>
                                <br/>
                                &copy; SDH Veselice 1921 - {year}
                            </p>
                        </div>
                    </Col>
                    <Col lg={4}>
                        <LinkList title={'Užitečné odkazy'} links={usefulLinks}/>
                    </Col>
                    <Col lg={4}>
                        <LinkList title={'Sbory v okolí'} links={nearSdh}/>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};
