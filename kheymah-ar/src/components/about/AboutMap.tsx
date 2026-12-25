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

const arabicCountryNames = new Map<string, string>([
  ["ir", "إيران"],
  ["in", "الهند"],
  ["cn", "الصين"],
  ["iq", "العراق"],
  ["af", "أفغانستان"],
  ["pk", "باكستان"],
  ["jp", "اليابان"],
  ["kr", "كوريا الجنوبية"],
  ["sa", "المملكة العربية السعودية"],
  ["tr", "تركيا"],
  ["ae", "الإمارات العربية المتحدة"],
  ["bd", "بنغلاديش"],
  ["id", "إندونيسيا"],
  ["my", "ماليزيا"],
  ["th", "تايلاند"],
  ["vn", "فيتنام"],
  ["kz", "كازاخستان"],
  ["uz", "أوزبكستان"],
  ["kg", "قيرغيزستان"],
  ["tj", "طاجيكستان"],
  ["tm", "تركمانستان"],
  ["az", "أذربيجان"],
  ["am", "أرمينيا"],
  ["ge", "جورجيا"],
  ["sy", "سوريا"],
  ["lb", "لبنان"],
  ["jo", "الأردن"],
  ["om", "عُمان"],
  ["qa", "قطر"],
  ["kw", "الكويت"],
  ["bh", "البحرين"],
  ["ye", "اليمن"],
  ["ph", "الفلبين"],
  ["lk", "سريلانكا"],
  ["np", "نيبال"],
  ["bt", "بوتان"],
  ["mm", "ميانمار"],
  ["la", "لاوس"],
  ["kh", "كمبوديا"],
  ["bn", "بروناي"],
  ["tl", "تيمور الشرقية"],
]);

function formatArabicNumber(value: number | undefined): string {
  if (typeof value === "undefined" || isNaN(value)) return "لا توجد بيانات";

  const units = [
    { value: 1e9, label: " مليار" },
    { value: 1e6, label: " مليون" },
    { value: 1e3, label: " ألف" },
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
  const name = arabicCountryNames.get(countryCode.toLowerCase()) ?? "غير معروف";
  const valueText = formatArabicNumber(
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

          if (typeof numValue === "number") {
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
