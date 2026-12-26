import {Seo} from '../../components/Seo/Seo';
import {EmailIcon} from '../../components/Icons/EmailIcon';
import {PhoneIcon} from '../../components/Icons/PhoneIcon';
import css from './fotoarchiv.module.css';

const registerUrl = 'https://fotky.kotrzina.cz/p/v/register';
const helpUrl = 'https://fotky.kotrzina.cz/p/v/help';
const contactName = 'Tomáš Kozák';
const contactEmail = 'kozak@talko.cz';
const contactPhone = 730996957;
const contactPhoneLabel = '730 996 957';

const FotoarchivPage = () => {
    return (
        <>
            <Seo
                title="Fotoarchiv | SDH Veselice"
                description="Jak se zaregistrovat do online fotoarchivu s fotkami z Veselice a z akcí sboru."
                path="/fotoarchiv/"
            />
            <div className={'contentCard'}>
                <h1>Fotoarchiv</h1>
                <p>
                    Fotky z Veselice a z akcí našeho sboru shromažďujeme v online fotoarchivu. Archiv není
                    veřejný — prohlížet ho mohou jen registrovaní uživatelé. Pokud se chcete přidat, postupujte
                    podle návodu níže.
                </p>
                <p>
                    Registrovaní uživatelé dostávají <strong>práva na čtení</strong>: fotky můžete prohlížet,
                    komentovat a nahrávat nové, ale nemůžete upravovat ty stávající (popisky, data, lidi na
                    fotkách, alba).
                </p>

                <div className={css.ctaWrap}>
                    <a href={registerUrl} className={css.cta}>Zaregistrovat se do fotoarchivu</a>
                </div>

                <h2 className={css.sectionTitle}>Jak se zaregistrovat</h2>
                <ol className={css.steps}>
                    <li>
                        <strong>Napište si o registrační heslo.</strong> Bez něj se zaregistrovat nejde. Ozvěte
                        se Tomáši Kozákovi — e-mailem nebo telefonem (kontakt je níže).
                    </li>
                    <li>
                        <strong>Otevřete registrační stránku:</strong>{' '}
                        <a href={registerUrl}>{registerUrl}</a>
                    </li>
                    <li>
                        <strong>Vyplňte formulář:</strong>
                        <ul className={css.fields}>
                            <li>
                                <strong>Uživatelské jméno</strong> — pod ním se budete přihlašovat (např.
                                {' '}<em>jannovak</em>).
                            </li>
                            <li>
                                <strong>Zobrazované jméno</strong> — vaše <strong>skutečné jméno a
                                příjmení</strong>, ne přezdívka. Podle něj vás poznáme a registraci schválíme.
                            </li>
                            <li>
                                <strong>E-mail</strong> — přijde na něj potvrzení registrace a zpráva o schválení.
                            </li>
                            <li>
                                <strong>Heslo</strong> a <strong>Heslo ještě jednou</strong> — vaše vlastní heslo
                                k účtu, alespoň 8 znaků.
                            </li>
                            <li>
                                <strong>Registrační slovo</strong> — heslo, které jste dostali v prvním kroku.
                            </li>
                        </ul>
                    </li>
                    <li>
                        <strong>Klikněte na „Zaregistrovat se“.</strong>
                    </li>
                    <li>
                        <strong>Počkejte na schválení.</strong> Každou registraci schvaluje ručně Tomáš Kozák,
                        takže se hned po registraci ještě nepřihlásíte. Jakmile je účet schválený, přijde vám
                        e-mail. Účet bude mít práva na čtení a nahrávání fotek.
                    </li>
                    <li>
                        <strong>Přihlaste se</strong> svým uživatelským jménem a heslem. Na přihlášení se dostanete
                        z registrační stránky odkazem „Zpět na přihlášení“.
                    </li>
                    <li>
                        <strong>Projděte si nápovědu.</strong> Po prvním přihlášení doporučujeme začít
                        v <a href={helpUrl}>nápovědě fotoarchivu</a> — najdete tam, jak fotky procházet,
                        hledat a nahrávat.
                    </li>
                </ol>

                <div className={css.notice}>
                    Registrujte se prosím <strong>vlastním jménem a příjmením</strong>, ne přezdívkou.
                    Registrace s přezdívkou nebo s neznámým jménem nebude schválena.
                </div>

                <h2 className={css.sectionTitle}>Registrační heslo a schválení</h2>
                <div className={'contactCard ' + css.contact}>
                    <h3 className={css.contactName}>{contactName}</h3>
                    <ul className={css.contactList}>
                        <li><EmailIcon/>&nbsp;&nbsp;<a href={'mailto:' + contactEmail}>{contactEmail}</a></li>
                        <li><PhoneIcon/>&nbsp;&nbsp;<a href={'tel:+420' + contactPhone}>{contactPhoneLabel}</a></li>
                    </ul>
                </div>
            </div>
        </>
    );
};

export default FotoarchivPage;
