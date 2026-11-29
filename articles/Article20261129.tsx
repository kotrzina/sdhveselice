import {Article} from "./Article";
import {ReactElement} from "react";

export class Article20261129 extends Article {

    getTitle(): string {
        return "Pozvánka na valnou hromadu 2027"
    }

    getSlug(): string {
        return "pozvanka-na-valnou-hromadu-2027"
    }

    getImage(): string {
        return "/articles/pozvanka_valna_hromada_2027.webp"
    }

    getPreheader(): string | null {
        return "SDH Veselice zve všechny své členy a příznivce na valnou hromadu, která se koná v sobotu 2. ledna 2027 v 18:00 ve víceúčelové budově."
    }

    getContent(): ReactElement {
        return (
            <>
                <p>
                    SDH Veselice zve všechny své členy a příznivce na <strong>valnou hromadu</strong>, na které
                    shrneme vše podstatné z činnosti sboru v roce 2026 a představíme plány na rok 2027.
                </p>

                <ul>
                    <li><strong>Kdy:</strong> sobota 2.&nbsp;ledna&nbsp;2027 v&nbsp;18:00</li>
                    <li><strong>Kde:</strong> víceúčelová budova ve Veselici</li>
                </ul>
            </>
        )
    }

    getPublishDate(): Date {
        return new Date(2026, 10, 29)
    }
}
