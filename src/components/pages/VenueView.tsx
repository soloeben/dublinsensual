"use client";

import { Accordion, Card, Chip, Link } from "@heroui/react";
import { ButtonLink, Eyebrow, PageHero, Section, SectionHead } from "@/components/ui";
import { LoadOnClick } from "@/components/LoadOnClick";
import { dublinPhotos, hotelGalleries, hotelGallery, lobbyTour, mainHall, venue, venueFilm, venueMap } from "@/content/venue";

export function VenueView() {
  return (
    <>
      <PageHero
        imageSrc={hotelGallery[0].photo.src}
        eyebrow="Venue"
        title={venue.shortName}
        standfirst={`${venue.summary} ${venue.address}.`}
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <ButtonLink href="/plan/">Rooms and budget</ButtonLink>
          <ButtonLink href={venue.website} variant="outline" external>Hotel website ↗</ButtonLink>
        </div>
      </PageHero>

      <Section>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4">
          {venue.highlights.map((h) => (
            <div key={h.label} className="border-t border-separator pt-4">
              <dt className="t-eyebrow !text-[0.62rem]">{h.label}</dt>
              <dd className="mt-2 text-4xl font-extralight text-[#efe7fb]">{h.value}</dd>
            </div>
          ))}
        </dl>
        <p className="t-prose mt-10">{venue.recognition}</p>
      </Section>

      <Section tone="veil">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <Eyebrow>The main hall</Eyebrow>
            <h2 className="t-display text-3xl sm:text-5xl">{mainHall.name}</h2>
            <div className="flex flex-wrap gap-2">
              <Chip variant="secondary" size="sm">{mainHall.size}</Chip>
              <Chip variant="secondary" size="sm">{mainHall.capacity}</Chip>
            </div>
            <p className="t-prose">{mainHall.setUp}. {mainHall.use}</p>
            <ul className="flex flex-col gap-3 text-[#c3b9e0]">
              {mainHall.features.map((f) => (
                <li key={f} className="flex gap-3 text-sm"><span aria-hidden="true" className="text-[#e16cba]">—</span>{f}</li>
              ))}
            </ul>
          </div>
          <LoadOnClick src={mainHall.tour.url} title={mainHall.tour.label} provider="Matterport" label={mainHall.tour.label} />
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="At the hotel" title="Everything under one roof" />
        <Accordion variant="surface" className="w-full" defaultExpandedKeys={["Rooms"]}>
          {venue.facilities.map((f) => (
            <Accordion.Item key={f.heading} id={f.heading}>
              <Accordion.Heading>
                <Accordion.Trigger className="text-lg font-light tracking-wide">
                  {f.heading}
                  <Accordion.Indicator />
                </Accordion.Trigger>
              </Accordion.Heading>
              <Accordion.Panel>
                <Accordion.Body className="t-prose">{f.detail}</Accordion.Body>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
      </Section>

      <Section tone="veil">
        <SectionHead eyebrow="Gallery" title="Arriving at CityNorth">
          <p>Photography from the hotel, in the order a guest meets it.</p>
        </SectionHead>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hotelGallery.map(({ photo, caption }) => (
            <li key={photo.src}>
              <figure className="flex flex-col gap-3">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <figcaption className="flex items-baseline justify-between gap-3 text-sm">
                  <span>{caption}</span>
                  <Link href={photo.creditUrl} target="_blank" rel="noopener noreferrer" className="text-[0.65rem] text-[#8d86b8] no-underline hover:text-white">{photo.credit}</Link>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-[#c3b9e0]">
          More from the hotel:{" "}
          {hotelGalleries.map((g, i) => (
            <span key={g.url}>
              {i > 0 && " · "}
              <Link href={g.url} target="_blank" rel="noopener noreferrer" className="text-[#f3b6e0]">{g.label} ↗</Link>
            </span>
          ))}
        </p>
      </Section>

      <Section>
        <SectionHead eyebrow="Getting there" title="Twenty kilometres from the airport" />
        <div className="grid gap-5 md:grid-cols-3">
          {venue.transport.map((t) => (
            <Card key={t.mode} className="gap-3 p-7">
              <Card.Title className="t-title text-xl">{t.mode}</Card.Title>
              <Card.Description className="t-prose text-[0.95rem]">{t.detail}</Card.Description>
            </Card>
          ))}
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <LoadOnClick src={venueMap.embedUrl} title="Map of CityNorth Hotel" provider="Google Maps" label="Find the hotel on the map" allowFullScreen={false} />
          <LoadOnClick src={`https://www.youtube-nocookie.com/embed/${venueFilm.youtubeId}`} title={venueFilm.title} provider="YouTube" label={venueFilm.title} />
        </div>
        <p className="mt-4 text-xs text-[#8d86b8]">
          Film: {venueFilm.credit}.{" "}
          <Link href={venueFilm.watchUrl} target="_blank" rel="noopener noreferrer" className="text-[#c3b9e0]">Watch on YouTube ↗</Link>
          {" · "}
          <Link href={venueMap.openUrl} target="_blank" rel="noopener noreferrer" className="text-[#c3b9e0]">Open in Google Maps ↗</Link>
          {" · "}
          <Link href={lobbyTour.url} target="_blank" rel="noopener noreferrer" className="text-[#c3b9e0]">{lobbyTour.label} ↗</Link>
        </p>
      </Section>

      <Section tone="veil">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Eyebrow>Dublin</Eyebrow>
            <h2 className="t-display text-3xl sm:text-4xl">The city is twenty-seven minutes away</h2>
            <p className="t-prose">The weekend stays in Meath, but Dublin is on the 910 coach for those who want a day in the city on either side.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[dublinPhotos.hapenny, dublinPhotos.luas].map((p) => (
              <figure key={p.src} className="flex flex-col gap-2">
                <div className="duotone relative aspect-[3/4] overflow-hidden rounded-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <figcaption className="text-[0.62rem] leading-snug text-[#8d86b8]">
                  <Link href={p.creditUrl} target="_blank" rel="noopener noreferrer" className="text-[#8d86b8] no-underline hover:text-white">{p.credit}</Link>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
