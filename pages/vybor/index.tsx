import * as React from 'react';
import {GetStaticPropsResult} from "next";
import {Col, Row, Table} from "react-bootstrap";
import {Seo} from "../../components/Seo/Seo";

type Member = {
    name: string
    func: string
    born: number
}

type Props = {
    members: Member[]
};

const BoardPage = (props: Props) => {
    return (
        <Row>
            <Seo
                title="Výbor | SDH Veselice"
                description="Členové výboru Sboru dobrovolných hasičů Veselice."
                path="/vybor/"
            />
            <h1>Výbor SDH Veselice</h1>

            <Col lg={8}>
                <div className={'tableWrapper'}>
                    <Table responsive={true} striped>
                        <tbody>
                        <tr>
                            <th>Funkce</th>
                            <th>Jméno</th>
                        </tr>
                        {props.members.map((person, idx) => {
                            return (
                                <tr key={idx}>
                                    <td>{person.func}</td>
                                    <td>{person.name}&nbsp;({person.born})</td>
                                </tr>
                            )
                        })}
                        </tbody>
                    </Table>
                </div>
            </Col>
        </Row>
    );
};

export default BoardPage

export async function getStaticProps(): Promise<GetStaticPropsResult<Props>> {
    return {
        props: {
            members: [
                {name: "Němec Lubomír", func: "Starosta", born: 1988},
                {name: "Kozák Tomáš", func: "1. náměstek starosty", born: 1991},
                {name: "Fabiánek Jiří", func: "Hospodář", born: 1992},
                {name: "Jarůšek Marek", func: "Velitel", born: 1978},
                {name: "Jarůšek Radim", func: "Člen výboru", born: 1979},
                {name: "Nečas Martin", func: "Člen výboru", born: 1987},
                {name: "Nečas Bohumil", func: "Člen výboru", born: 1977},
                {name: "Fabiánek Jan", func: "Člen výboru", born: 1991},
                {name: "Fabiánek Tomáš", func: "Člen výboru", born: 2003},
            ]
        },
    }
}
