import * as React from 'react';

export type Link = {
    title: string
    href: string
}

type Props = {
    title: string
    links: Array<Link>
};

export const LinkList = (props: Props) => {
    return (
        <>
            <h2>{props.title}</h2>
            <ul>
                {props.links.map((link, idx) => {
                    return (
                        <li key={idx}>
                            <a rel={'noreferrer'} target={'_blank'} href={link.href}>{link.title}</a>
                        </li>
                    )
                })}
            </ul>
        </>
    )

};
