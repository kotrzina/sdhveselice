import * as React from 'react';
import type {ArticleDate as ArticleDateValue} from "../../articles/articleDate";
import css from "./articleDate.module.css";

type Props = {
    date: ArticleDateValue | null
}

/**
 * Publish date of an article; renders nothing for articles without a real date
 */
export const ArticleDate = ({date}: Props) => {
    if (date === null) {
        return null
    }

    return <time className={css.date} dateTime={date.iso}>{date.label}</time>
};
