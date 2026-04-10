// PATH: src/components/sections/DetailedConditionsSection.jsx

import { getCardinal16 } from "../../utils/cardinal";

export default function DetailedConditionsSection({
  weather,
  swell,
  tideAnalysis,
  moon,
  sun,
  risk
}) {
  if (!weather || !swell || !tideAnalysis) return null;

  const windCompass = getCardinal16(weather.windDirection);
  const swellCompass = getCardinal16(swell.direction);

  return (
    <div className="detailed-conditions neon-card">
      <h2>Detailed Conditions</h2>

      {/* WIND */}
      <div className="dc-block">
        <div className="dc-title">Wind</div>

        <div className="dc-row">
          <span className="label">Speed</span>
          <span className="value">{weather.windSpeed} kt</span>
        </div>

        <div className="dc-row">
          <span className="label">Direction</span>
          <span className="value">
            {weather.windDirection}° {windCompass}
          </span>
        </div>

        <div
          className="arrow arrow-wind"
          style={{ transform: `rotate(${weather.windDirection + 180}deg)` }}
        />

        <div className="dc-row">
          <span className="label">Beaufort</span>
          <span className="value">Bft {weather.windBft}</span>
        </div>
      </div>

      {/* SWELL */}
      <div className="dc-block">
        <div className="dc-title">Swell</div>

        <div className="dc-row">
          <span className="label">Height</span>
          <span className="value">{swell.height} m</span>
        </div>

        <div className="dc-row">
          <span className="label">Period</span>
          <span className="value">{swell.period} s</span>
        </div>

        <div className="dc-row">
          <span className="label">Direction</span>
          <span className="value">
            {swell.direction}° {swellCompass}
          </span>
        </div>

        <div
          className="arrow arrow-swell"
          style={{ transform: `rotate(${swell.direction}deg)` }}
        />
      </div>

      {/* TIDE */}
      <div className="dc-block">
        <div className="dc-title">Tide</div>

        <div className="dc-row">
          <span className="label">State</span>
          <span className="value">{tideAnalysis.state}</span>
        </div>

        <div className="dc-row">
          <span className="label">Flow</span>
          <span className="value">{tideAnalysis.flow}</span>
        </div>

        <div className="dc-row">
          <span className="label">Spring/Neap</span>
          <span className="value">{tideAnalysis.springNeap}</span>
        </div>
      </div>

      {/* WEATHER */}
      <div className="dc-block">
        <div className="dc-title">Weather</div>

        <div className="dc-row">
          <span className="label">Visibility</span>
          <span className="value">{weather.visibility} km</span>
        </div>

        <div className="dc-row">
          <span className="label">Cloud Cover</span>
          <span className="value">{weather.cloud}%</span>
        </div>

        <div className="dc-row">
          <span className="label">Rain</span>
          <span className="value">{weather.rain} mm</span>
        </div>

        <div className="dc-row">
          <span className="label">Temperature</span>
          <span className="value">{weather.temperature}°C</span>
        </div>

        <div className="dc-row">
          <span className="label">UV Index</span>
          <span className="value">{weather.uv}</span>
        </div>
      </div>

      {/* SUN */}
      <div className="dc-block">
        <div className="dc-title">Sun</div>

        <div className="dc-row">
          <span className="label">Sunrise</span>
          <span className="value">{sun.sunrise}</span>
        </div>

        <div className="dc-row">
          <span className="label">Sunset</span>
          <span className="value">{sun.sunset}</span>
        </div>
      </div>

      {/* MOON */}
      <div className="dc-block">
        <div className="dc-title">Moon</div>

        <div className="dc-row">
          <span className="label">Phase</span>
          <span className="value">{moon.phase}</span>
        </div>

        <div className="dc-row">
          <span className="label">Illumination</span>
          <span className="value">{moon.illumination}%</span>
        </div>
      </div>

      {/* RISK */}
      <div className="dc-block">
        <div className="dc-title">Risk Factors</div>

        <div className="dc-row">
          <span className="label">Overall</span>
          <span className="value" style={{ color: risk.colour }}>
            {risk.level}
          </span>
        </div>

        <div className="dc-row">
          <span className="label">Wind Impact</span>
          <span className="value">{risk.windImpact}</span>
        </div>

        <div className="dc-row">
          <span className="label">Swell Impact</span>
          <span className="value">{risk.swellImpact}</span>
        </div>

        <div className="dc-row">
          <span className="label">Visibility Impact</span>
          <span className="value">{risk.visibilityImpact}</span>
        </div>
      </div>
    </div>
  );
}
