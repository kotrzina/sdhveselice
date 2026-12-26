export type ArticleDate = {
    iso: string
    label: string
}

const MONTHS = [
    "ledna", "února", "března", "dubna", "května", "června",
    "července", "srpna", "září", "října", "listopadu", "prosince",
]

/**
 * Formats a publish date for the <time> element: ISO date + Czech label.
 * Publish dates are created in local time, so only local getters are used
 * (toISOString() would shift them to the previous day).
 */
export function formatArticleDate(date: Date): ArticleDate {
    const year = date.getFullYear()
    const month = (date.getMonth() + 1).toString().padStart(2, "0")
    const day = date.getDate().toString().padStart(2, "0")

    return {
        iso: `${year}-${month}-${day}`,
        label: `${date.getDate()}.\u00a0${MONTHS[date.getMonth()]} ${year}`,
    }
}
