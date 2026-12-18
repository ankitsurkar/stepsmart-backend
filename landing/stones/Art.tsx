import React from "react";
export function Hills() {
  return (
    <svg
      className="sl-hills"
      viewBox="0 0 640 155"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <g id="sl-pine">
          <path d="M0 0l-8 20h4l-8 14h6l-9 16h30L6 34h6L4 20h4z" />
        </g>
      </defs>
      <circle cx="450" cy="52" r="31" fill="#ffc96a" />
      <path
        fill="white"
        d="M34 54q1-10 16-9q13-32 38-7q17-2 20 16ZM245 30q6-10 15-7q12-21 29 0q14-1 15 7ZM490 63q7-13 21-11q16-28 38 0q15-2 21 11Z"
      />
      <path
        fill="#87ced6"
        d="M0 97L142 40l94 50 65-37 69 29 120-18 70-24 80 30v90H0Z"
      />
      <path
        fill="#419eb2"
        d="M0 81L65 61l65 20 82-23 26 9 44-10 19-11 18-4 27 8 15 4 77 41 135-36 67 22v80H0Z"
      />
      <path d="M319 43V7" stroke="#183c57" strokeWidth="3" />
      <path d="M320 7q10-4 19 1t18 0v17q-10 5-20 0t-17 0" fill="#f05d36" />
      <path
        fill="#19738b"
        d="M0 65Q80 78 130 94T320 110Q530 104 640 58V160H0Z"
      />
      <path
        d="M319 43q-50 16 2 23t-32 20q-57 16 23 29"
        stroke="#f9dc97"
        strokeWidth="6"
        fill="none"
      />
      <g fill="#125771">
        {[0, 21, 53, 87, 117, 509, 542, 562, 584, 620, 638].map((x, i) => (
          <use
            key={x}
            href="#sl-pine"
            transform={`translate(${x} ${45 + ((i * 17) % 37)}) scale(${1 + (i % 3) * 0.21})`}
          />
        ))}
      </g>
    </svg>
  );
}
export function Mark({ value }: { value: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" width="32" height="32">
      {value === "yes" ? (
        <path
          d="M8 21l8 8L33 11"
          stroke="#117054"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
      ) : value === "unknown" ? (
        <text x="20" y="31" textAnchor="middle" fontSize="31" fill="#674591">
          ?
        </text>
      ) : value === "ladder" ? (
        <path
          d="M7 36L17 4M23 36L33 4M15 10h16M12 20h16M9 30h16"
          stroke="#965317"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ) : (
        <g transform={value === "partly" ? "translate(7 11) scale(.66)" : ""}>
          <path fill="#705447" d="M1 28L7 14 20 6l12 5 7 17-7 6H9Z" />
          <path fill="#ba9481" d="M7 14L20 6l12 5-9 6Z" />
          <path fill="#977566" d="M1 28l6-14 16 3 4 13Z" />
        </g>
      )}
    </svg>
  );
}
export function Die({ n }: { n: number }) {
  return (
    <div className="sl-die" aria-hidden="true">
      {["", "5", "19", "159", "1379", "13579", "134679"][n]
        .split("")
        .map((x) => (
          <i
            key={x}
            style={{ gridArea: Math.ceil(Number(x) / 3) + " / " + (((Number(x) - 1) % 3) + 1) }}
          />
        ))}
    </div>
  );
}
