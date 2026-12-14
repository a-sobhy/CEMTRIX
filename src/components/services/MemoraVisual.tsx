import Image from "next/image";

import memora from "../../../public/assets/memora-ai.png";

export function MemoraVisual() {
    return (
        <div className="rounded-xl overflow-hidden shadow-2xl">
            {/* Static import gives next/image the intrinsic width/height (no layout shift). */}
            <Image
                src={memora}
                alt="Memora AI answering a question about contract approvals from a company policy vault, with the cited passage, Arabic OCR and related documents"
                sizes="(min-width: 1024px) 560px, 100vw"
                className="w-full h-auto"
            />
        </div>
    );
}
