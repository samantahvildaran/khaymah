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

const persianCountryNames = new Map<string, string>([
  ["ir", "ایران"],
  ["in", "هند"],
  ["cn", "چین"],
  ["iq", "عراق"],
  ["af", "افغانستان"],
  ["pk", "پاکستان"],
  ["jp", "ژاپن"],
  ["kr", "کره جنوبی"],
  ["sa", "عربستان سعودی"],
  ["tr", "ترکیه"],
  ["ae", "امارات متحده عربی"],
  ["bd", "بنگلادش"],
  ["id", "اندونزی"],
  ["my", "مالزی"],
  ["th", "تایلند"],
  ["vn", "ویتنام"],
  ["kz", "قزاقستان"],
  ["uz", "ازبکستان"],
  ["kg", "قرقیزستان"],
  ["tj", "تاجیکستان"],
  ["tm", "ترکمنستان"],
  ["az", "آذربایجان"],
  ["am", "ارمنستان"],
  ["ge", "گرجستان"],
  ["sy", "سوریه"],
  ["lb", "لبنان"],
  ["jo", "اردن"],
  ["om", "عمان"],
  ["qa", "قطر"],
  ["kw", "کویت"],
  ["bh", "بحرین"],
  ["ye", "یمن"],
  ["ph", "فیلیپین"],
  ["lk", "سری‌لانکا"],
  ["np", "نپال"],
  ["bt", "بوتان"],
  ["mm", "میانمار"],
  ["la", "لائوس"],
  ["kh", "کامبوج"],
  ["bn", "برونئی"],
  ["tl", "تیمور شرقی"],
]);

function formatPersianNumber(value: number | undefined): string {
  if (typeof value === "undefined" || isNaN(value)) return "بدون داده";

  const units = [
    { value: 1e9, label: " میلیارد " },
    { value: 1e6, label: " میلیون " },
    { value: 1e3, label: " هزار " },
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

  return `${value} `;
}

const getTooltipText = ({
  countryCode,
  countryValue,
}: CountryContext): string => {
  const name = persianCountryNames.get(countryCode.toLowerCase()) ?? "نامشخص";
  const valueText = formatPersianNumber(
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
