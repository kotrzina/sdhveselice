import {Seo} from '../components/Seo/Seo';
import Link from 'next/link';

const NotFoundPage = () => {
    return (
        <>
            <Seo
                title="Stránka nenalezena | SDH Veselice"
                description="Stránka nebyla nalezena."
                path={null}
            />
            <div className={'contentCard'}>
                <h1>Stránka nenalezena</h1>
                <p>Tahle stránka neexistuje, nebo se přestěhovala jinam.</p>
                <ul>
                    <li><Link href="/">Zpět na úvodní stránku</Link></li>
                    <li><Link href="/novinky/1/">Přejít na novinky</Link></li>
                </ul>
            </div>
        </>
    );
};

export default NotFoundPage;
