import {useSyncExternalStore} from 'react';

// The date is read on render; nothing notifies about a change at midnight.
const subscribe = () => () => {};

// Local date of the visitor. Not toISOString(), which is UTC and is a day behind shortly after midnight.
const getToday = (): string => {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');

    return `${now.getFullYear()}-${month}-${day}`;
};

const getServerToday = (): string | null => null;

/**
 * Today's date as YYYY-MM-DD, or null in the static HTML and during hydration.
 */
export const useToday = (): string | null => useSyncExternalStore(subscribe, getToday, getServerToday);
