import {Article} from "./Article";
import {ReactElement} from "react";
import {Gallery} from "../components/Gallery/Gallery";

export class Article20250616 extends Article {

    getTitle(): string {
        return "Pouť 2025"
    }

    getSlug(): string {
        return "pout-2025"
    }

    getImage(): string {
        return "/articles/pout_2025.webp"
    }

    getPreheader(): string | null {
        return "Ve dnech 14. a 15. června 2025 se konala tradiční pouť ve Veselici."
    }

    getContent(): ReactElement {
        return (
            <>
                <p>
                    Ve dnech 14. a 15. června 2025 se konala tradiční pouť ve Veselici. Program byl následující:
                </p>

                <ul>
                    <li><strong>Sobota</strong>
                        <ul>
                            <li>Odpoledne plné her - olympijské hry pro děti</li>
                            <li>Loutkové divadlo</li>
                            <li>Diskotéka pro děti</li>
                            <li>Večer zábava se skupinou TrioKent</li>
                        </ul>
                    </li>
                    <li><strong>Neděle</strong>
                        <ul>
                            <li>Posezení s reprodukovanou hudbou</li>
                        </ul>
                    </li>
                </ul>

                <Gallery title={"Fotky"} srcs={[
                    "/gallery/pout_2025/1.webp",
                    "/gallery/pout_2025/2.webp",
                    "/gallery/pout_2025/3.webp",
                    "/gallery/pout_2025/4.webp",
                    "/gallery/pout_2025/5.webp",
                    "/gallery/pout_2025/6.webp",
                ]}/>
            </>
        )
    }

    getPublishDate(): Date {
        return new Date(2025, 5, 16)
    }
}
