"use client";

import { Card, Description, Input, Label, TextField } from "@heroui/react";
import { CheckboxButtonGroup } from "@heroui-pro/react/checkbox-button-group";
import { NumberStepper } from "@heroui-pro/react/number-stepper";
import { RadioButtonGroup } from "@heroui-pro/react/radio-button-group";
import { useState } from "react";
import { budget, hotelMeals, roomRates, stayTerms, venue } from "@/content/venue";

const eur = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

function toAmount(raw: string): number {
  const n = Number(raw.replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function Stepper({ label, value, min, max, onChange, hint, unit }: {
  label: string; value: number; min: number; max: number; onChange: (n: number) => void; hint?: string; unit: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="t-eyebrow !text-[0.62rem]" id={`lbl-${label}`}>{label}</span>
      <div className="flex items-center gap-4">
        <NumberStepper aria-labelledby={`lbl-${label}`} value={value} onChange={onChange} minValue={min} maxValue={max} step={1}>
          <NumberStepper.Group>
            <NumberStepper.DecrementButton />
            <NumberStepper.Value />
            <NumberStepper.IncrementButton />
          </NumberStepper.Group>
        </NumberStepper>
        <span className="text-sm text-[#c3b9e0]">{unit}</span>
      </div>
      {hint && <p className="text-xs text-[#8d86b8]">{hint}</p>}
    </div>
  );
}

function Money({ label, hint, value, onChange }: { label: string; hint?: string; value: string; onChange: (v: string) => void }) {
  return (
    <TextField value={value} onChange={(v) => onChange(v.replace(/[^\d.,]/g, ""))} inputMode="decimal" autoComplete="off" fullWidth>
      <Label>{label} (€)</Label>
      <Input />
      {hint && <Description>{hint}</Description>}
    </TextField>
  );
}

export function BudgetCalculator() {
  const [people, setPeople] = useState(2);
  const [occupancy, setOccupancy] = useState("2");
  const [nights, setNights] = useState<number>(budget.defaultNights);
  const [pass, setPass] = useState(String(budget.passPrice));
  const [flight, setFlight] = useState(String(budget.defaultFlight));
  const [transport, setTransport] = useState(String(budget.defaultTransport));
  const [meals, setMeals] = useState<string[]>(["dinner"]);
  const [otherFood, setOtherFood] = useState(String(budget.defaultOtherFood));

  const occ = Number(occupancy);
  const rate = roomRates.find((r) => r.occupancy === occ)?.perRoomPerNight ?? 0;
  const rooms = Math.ceil(people / occ);
  const stayPerPerson = (rooms * rate * nights) / people;

  const lunch = meals.includes("lunch");
  const dinner = meals.includes("dinner");
  const foodPerDay = (lunch ? hotelMeals.lunch : 0) + (dinner ? hotelMeals.dinner : 0) + toAmount(otherFood);
  const mealsNote = ["Breakfast included", lunch ? "hotel lunch" : null, dinner ? "hotel dinner" : null].filter(Boolean).join(" · ");

  const lines = [
    { label: "Festival pass", value: toAmount(pass), note: "Working estimate, no price is set" },
    { label: "Accommodation", value: stayPerPerson, note: `${rooms} ${rooms === 1 ? "room" : "rooms"} × ${nights} ${nights === 1 ? "night" : "nights"}, shared by ${people}` },
    { label: "Flights", value: toAmount(flight), note: "Return, your fare" },
    { label: "Food & drink", value: foodPerDay * nights, note: `${mealsNote} — ${eur.format(foodPerDay)} × ${nights} days` },
    { label: "Local transport", value: toAmount(transport), note: "Airport and coach" },
  ];
  const perPerson = lines.reduce((s, l) => s + l.value, 0);

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.35fr_1fr]">
      <form onSubmit={(e) => e.preventDefault()} aria-label="Budget inputs" className="flex flex-col gap-10">
        <Stepper label="People in your group" value={people} min={1} max={12} onChange={setPeople} unit={people === 1 ? "person" : "people"} />

        <RadioButtonGroup aria-label="Room sharing" value={occupancy} onChange={setOccupancy} layout="grid" className="grid-cols-2 sm:grid-cols-4">
          {roomRates.map((r) => (
            <RadioButtonGroup.Item key={r.occupancy} value={String(r.occupancy)} className="!gap-1 !p-4">
              <RadioButtonGroup.Indicator />
              <RadioButtonGroup.ItemContent>
                <span className="text-sm font-medium">{r.occupancy === 1 ? "1 person" : `${r.occupancy} sharing`}</span>
                <span className="text-xs text-[#c3b9e0]">{r.label} · {eur.format(r.perRoomPerNight)}/night</span>
              </RadioButtonGroup.ItemContent>
            </RadioButtonGroup.Item>
          ))}
        </RadioButtonGroup>

        <Stepper
          label="Nights at the hotel" value={nights} min={stayTerms.minimumNights} max={budget.maxNights} onChange={setNights}
          unit={nights === 1 ? "night" : "nights"} hint={`The festival room rate needs a minimum stay of ${stayTerms.minimumNights} nights.`}
        />

        <div className="grid gap-6 sm:grid-cols-2">
          <Money label="Festival pass, per person" hint="A working figure. Passes are not on sale." value={pass} onChange={setPass} />
          <Money label="Return flight, per person" hint="Dublin Airport (DUB) is the nearest airport." value={flight} onChange={setFlight} />
        </div>

        <div className="flex flex-col gap-4">
          <span className="t-eyebrow !text-[0.62rem]">Food &amp; drink, per person</span>
          <p className="text-xs text-[#8d86b8]">Breakfast is included in every room rate. Add hotel meals when you book, or eat out.</p>
          <CheckboxButtonGroup aria-label="Hotel meals" value={meals} onChange={setMeals} className="grid-cols-1 sm:grid-cols-2">
            <CheckboxButtonGroup.Item value="lunch" className="!p-4">
              <CheckboxButtonGroup.Indicator />
              <CheckboxButtonGroup.ItemContent>
                <span className="text-sm font-medium">Hotel lunch</span>
                <span className="text-xs text-[#c3b9e0]">{eur.format(hotelMeals.lunch)} per day</span>
              </CheckboxButtonGroup.ItemContent>
            </CheckboxButtonGroup.Item>
            <CheckboxButtonGroup.Item value="dinner" className="!p-4">
              <CheckboxButtonGroup.Indicator />
              <CheckboxButtonGroup.ItemContent>
                <span className="text-sm font-medium">Hotel dinner</span>
                <span className="text-xs text-[#c3b9e0]">{eur.format(hotelMeals.dinner)} per night</span>
              </CheckboxButtonGroup.ItemContent>
            </CheckboxButtonGroup.Item>
          </CheckboxButtonGroup>
          <Money label="Snacks, drinks and other food, per day" hint="Coffee, water, drinks at the socials, or meals out instead of the hotel." value={otherFood} onChange={setOtherFood} />
        </div>

        <Money label="Local transport, per person" hint={`Airport taxis to ${venue.shortName} run on fixed fares; split them across the car. Coach 910 from the city is €15 return.`} value={transport} onChange={setTransport} />
      </form>

      <Card className="gap-6 p-7 lg:sticky lg:top-24" aria-labelledby="budget-summary-title">
        <Card.Header>
          <Card.Title id="budget-summary-title" className="t-eyebrow">Your estimate</Card.Title>
        </Card.Header>
        <Card.Content className="gap-6">
          <div aria-live="polite" className="flex flex-col gap-3">
            <div>
              <p className="t-eyebrow !text-[0.6rem]">Per person</p>
              <p className="text-5xl font-extralight text-[#efe7fb]">{eur.format(perPerson)}</p>
            </div>
            {people > 1 && (
              <div>
                <p className="t-eyebrow !text-[0.6rem]">Whole group of {people}</p>
                <p className="text-2xl font-light text-[#f3b6e0]">{eur.format(perPerson * people)}</p>
              </div>
            )}
          </div>
          <ul className="flex flex-col divide-y divide-[color:var(--separator)] border-y border-separator">
            {lines.map((l) => (
              <li key={l.label} className="flex items-start justify-between gap-4 py-3">
                <span className="text-sm">
                  {l.label}
                  <span className="mt-0.5 block text-xs text-[#8d86b8]">{l.note}</span>
                </span>
                <span className="text-sm tabular-nums">{eur.format(l.value)}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs leading-relaxed text-[#8d86b8]">
            A planning estimate, not a quote. No pass price is final and passes are not on sale. Room and meal prices are the hotel&apos;s festival rates.
          </p>
        </Card.Content>
      </Card>
    </div>
  );
}
