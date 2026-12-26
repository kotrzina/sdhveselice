import Link from 'next/link';
import {Seo} from '../../components/Seo/Seo';
import css from './akce.module.css';
import {events2026, EventItem} from '../../data/events';
import {useToday} from '../../hooks/useToday';

const AkcePage = () => {
    const today = useToday();

    const isPast = (event: EventItem) => today !== null && event.date < today;

    return (
        <>
            <Seo
                title="Kalendář akcí | SDH Veselice"
                description="Kalendář akcí SDH Veselice: valná hromada, ostatky, pálení čarodějnic, Lesempolem a pouť."
                path="/akce/"
            />
            <div className={'contentCard'}>
                <h1>Kalendář akcí 2026</h1>
                <div className={css.eventList}>
                    {events2026.map((event, idx) => (
                        <div key={idx} className={`${css.eventRow} ${isPast(event) ? css.past : ''}`}>
                            <span className={css.dateBadge}>{event.dateLabel}</span>
                            <span className={css.eventTitle}>
                                {event.link ? (
                                    <Link href={event.link} className={css.eventLink}>{event.title}</Link>
                                ) : (
                                    <span>{event.title}</span>
                                )}
                                {isPast(event) && <span className={css.pastLabel}>(proběhlo)</span>}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default AkcePage;
