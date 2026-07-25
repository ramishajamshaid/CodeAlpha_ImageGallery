import React from 'react'

function HeroSection({ category, count }) {
    const heroTitles = {
        all: {
            first: "Explore",
            second: "Gallery",
        },
        nature: {
            first: "Nature's",
            second: "Beauty",
        },
        animal: {
            first: "Animal",
            second: "Kingdom",
        },
        car: {
            first: "Automotive",
            second: "World",
        },
    };
    return (
        <section className="relative w-full px-20 h-40 flex justify-between items-center after:content-[''] after:absolute after:inset-0 after:bg-[linear-gradient(135deg,rgba(200,169,110,0.04)_0%,transparent_60%)] font-serif">
            <h2 className="text-5xl text-(--text-color) font-extralight">{heroTitles[category].first} <span className="text-(--accent) italic"><i>{heroTitles[category].second}</i></span></h2>
            <span className="text-(--text-muted) text-lg"><span id="imageCount">{count}</span> Images</span>
        </section>
    )
}

export default HeroSection
