// PATH: src/components/sections/HourlyConditionsSection.jsx

import { useEffect, useRef } from "react";
import HourlyCard from "../cards/HourlyCard";

export default function HourlyConditionsSection({ hourly, selectedTime }) {
  const scrollRef = useRef(null);

  if (!hourly || hourly.length === 0) {
    return <div className="hourly-conditions-section">No hourly data</div>;
  }

  /* -------------------------------------------------------
     AUTO‑SCROLL TO SELECTED HOUR
  ------------------------------------------------------- */
  useEffect(() => {
    if (!scrollRef.current || !selectedTime) return;

    const container = scrollRef.current;
    const cards = container.querySelectorAll(".hourly-card");

    const targetIndex = hourly.findIndex((h) => h.time === selectedTime);
    if (targetIndex === -1) return;

    const targetCard = cards[targetIndex];
    if (!targetCard) return;

    const containerRect = container.getBoundingClientRect();
    const cardRect = targetCard.getBoundingClientRect();

    const offset =
      cardRect.left -
      containerRect.left -
      containerRect.width / 2 +
      cardRect.width / 2;

    container.scrollTo({
      left: container.scrollLeft + offset,
      behavior: "smooth"
    });
  }, [selectedTime, hourly]);

  return (
    <div className="hourly-conditions-section">
      <div className="hourly-scroll" ref={scrollRef}>
        {hourly.map((h, i) => (
          <HourlyCard
            key={i}
            hour={h}
            isSelected={h.time === selectedTime}
          />
        ))}
      </div>
    </div>
  );
}
