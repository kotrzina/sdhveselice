import * as React from 'react';
import {Col, Image, Row} from "react-bootstrap";

type Props = {
    title?: string
    srcs: Array<string>
};

export const Gallery = (props: Props) => {

    const {srcs, title = 'Galerie:'} = props;

    return (
        <Row className={'gallery'}>
            <Col lg={12}>
                <h2>{title}</h2>
            </Col>
            {srcs.map((src, idx) => {
                return (
                    <Col lg={4} key={idx}>
                        <a href={src} aria-label={`Zvětšit fotku ${idx + 1} z ${srcs.length}`}>
                            <Image alt="" src={src} width={'100%'} loading="lazy" decoding="async"/>
                        </a>
                    </Col>
                )
            })}
        </Row>
    );
};
