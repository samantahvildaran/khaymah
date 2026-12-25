"use client";
import * as React from "react";
import WorldMap, { CountryContext, type DataItem } from "react-svg-worldmap";

const asiaData: DataItem<number>[] = [
  { country: "IR", value: 2323 },
  { country: "IN", value: 456 },
  { country: "CN", value: 789 },
  { country: "IQ", value: 789 },
  { country: "AF", value: 300 },
  { country: "PK", value: 600 },
  { country: "MM", value: 600 },
  { country: "GE", value: 600 },
  { country: "KW", value: 600 },
];

const englishCountryNames = new Map<string, string>([
  ["ir", "Iran"],
  ["in", "India"],
  ["cn", "China"],
  ["iq", "Iraq"],
  ["af", "Afghanistan"],
  ["pk", "Pakistan"],
  ["jp", "Japan"],
  ["kr", "South Korea"],
  ["sa", "Saudi Arabia"],
  ["tr", "Turkey"],
  ["ae", "United Arab Emirates"],
  ["bd", "Bangladesh"],
  ["id", "Indonesia"],
  ["my", "Malaysia"],
  ["th", "Thailand"],
  ["vn", "Vietnam"],
  ["kz", "Kazakhstan"],
  ["uz", "Uzbekistan"],
  ["kg", "Kyrgyzstan"],
  ["tj", "Tajikistan"],
  ["tm", "Turkmenistan"],
  ["az", "Azerbaijan"],
  ["am", "Armenia"],
  ["ge", "Georgia"],
  ["sy", "Syria"],
  ["lb", "Lebanon"],
  ["jo", "Jordan"],
  ["om", "Oman"],
  ["qa", "Qatar"],
  ["kw", "Kuwait"],
  ["bh", "Bahrain"],
  ["ye", "Yemen"],
  ["ph", "Philippines"],
  ["lk", "Sri Lanka"],
  ["np", "Nepal"],
  ["bt", "Bhutan"],
  ["mm", "Myanmar"],
  ["la", "Laos"],
  ["kh", "Cambodia"],
  ["bn", "Brunei"],
  ["tl", "Timor-Leste"],
]);

function formatEnglishNumber(value: number | undefined): string {
  if (typeof value === "undefined" || isNaN(value)) return "No data";

  const units = [
    { value: 1e9, label: " billion" },
    { value: 1e6, label: " million" },
    { value: 1e3, label: " thousand" },
    { value: 1, label: "" },
  ];

  const unit = units.find((u) => value >= u.value);
  if (unit) {
    const num = (value / unit.value)
      .toFixed(2)
      .replace(/\.00$/, "")
      .replace(/(\.\d)0$/, "$1");
    return `${num}${unit.label}`;
  }

  return `${value}`;
}

const getTooltipText = ({
  countryCode,
  countryValue,
}: CountryContext): string => {
  const name = englishCountryNames.get(countryCode.toLowerCase()) ?? "Unknown";
  const valueText = formatEnglishNumber(
    typeof countryValue === "string" ? parseFloat(countryValue) : countryValue,
  );
  return `${name}: ${valueText}`;
};

export default function AsiaOnlyMap(): React.JSX.Element {
  return (
    <div className="w-full max-w-4xl mx-auto" style={{ direction: "ltr" }}>
      <WorldMap
        data={asiaData}
        size="responsive"
        color="#4CAF50"
        backgroundColor="#fbf9fa"
        richInteraction
        tooltipTextFunction={getTooltipText}
        styleFunction={({ countryValue, color }) => {
          const numValue =
            typeof countryValue === "string"
              ? parseFloat(countryValue)
              : countryValue;
          let fillOpacity = 0.1;
          if (typeof numValue == "number") {
            if (!isNaN(numValue)) {
              if (numValue > 2000) fillOpacity = 0.9;
              else if (numValue > 500) fillOpacity = 0.7;
              else fillOpacity = 0.5;
            }
          }
          return {
            fill: color,
            fillOpacity,
            stroke: "#a0a0a0",
            strokeWidth: 0.5,
            cursor: "pointer",
          };
        }}
      />
    </div>
  );
}
