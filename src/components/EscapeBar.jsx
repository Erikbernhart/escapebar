import { useState } from "react";
import { scaleLinear, scaleBand, max } from "d3";

const escapeData = [
  { count: 6,  name: "Hantavirus" },
  { count: 7,  name: "Tularemia" },
  { count: 7,  name: "Dengue" },
  { count: 9,  name: "Ebola" },
  { count: 11, name: "E. coli" },
  { count: 15, name: "Tuberculosis" },
  { count: 17, name: "Salmonella" },
  { count: 18, name: "Vaccinia" },
  { count: 54, name: "Brucella" },
];
const margin = { top: 80, right: 30, bottom: 40, left: 100 };
const width  = 800 - margin.left - margin.right;
const height = 600 - margin.top  - margin.bottom;

export default function EscapeBar({ data = escapeData }) {
  const [hovered, setHovered] = useState(null);

  // X: count values → pixel width
  const xScale = scaleLinear()
    .domain([0, max(data, d => d.count)])
    .range([0, width]);

  // Y: disease names → vertical position (scaleBand for categorical)
  const yScale = scaleBand()
    .domain([...data].reverse().map(d => d.name))
    .range([0, height])
    .padding(0.4);

  return (
    <svg
      width={width + margin.left + margin.right}
      height={height + margin.top + margin.bottom}
    >

       
  <text x={margin.left} y={20} fontSize={20} fontWeight="bold" fill="#222">
   Escape artists
  </text>
  
  <text x={margin.left} y={40} fontSize={16} fill="#222">
    Number of laboratory-acquired infections, 1970-2021
  </text>
      {/* offset the drawing area by the margins */}
      <g transform={`translate(${margin.left}, ${margin.top})`}>
      {[0,5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].map((tick) => (
        <line
          key={tick}
           x1={xScale(tick)}
          x2={xScale(tick)}
          y1={0}
          y2={height}
          stroke="#e0e0e0"
          
        />
      ))}
      {/* X=0 axis line */}
<line
  x1={xScale(0)}
  x2={xScale(0)}
  y1={0}
  y2={height}
  stroke="black"
  strokeWidth={1.5}
/>
        {/* Bars */}
        {data.map((d) => (
          <g key={d.name}
            onMouseEnter={() => setHovered(d)}
            onMouseLeave={() => setHovered(null)}
            style={{ cursor: "pointer" }}
          >
            <rect
              x={0}
              y={yScale(d.name)}
              width={xScale(d.count)}
              height={yScale.bandwidth()}
              fill={hovered?.name === d.name ? "#076fa2" : "#076fa2"}
              rx={0}
              style={{ transition: "fill 0.15s" }}
            />
            

          </g>
        ))}
         {/* Y axis: disease names */}
{data.map((d) => {
  const outsideNames = ["Hantavirus", "Tularemia", "Dengue"];
  const isOutside = outsideNames.includes(d.name);
  return (
    <g key={d.name}>
      <text
        x={isOutside ? xScale(d.count) + 10 : 10}
        y={yScale(d.name) + yScale.bandwidth() / 2}
        dy="0.35em"
        textAnchor="start"
        fontSize={16}
        fill={isOutside ? "#076fa2" : "white"}
      >
        {d.name}
      </text>
    </g>
  );
})}


        {/* X axis ticks */}
        {[0,5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].map((tick) => (
          <g key={tick} transform={`translate(${xScale(tick)}, 0)`}>
            <line y2={4} stroke="#ccc" />
            <text y={-8} textAnchor="middle" fontSize={11} fill="#888">
              {tick}
            </text>
          </g>
        ))}
      </g>

<text
    x={0 + margin.left + margin.right -30}
    y={height + margin.top + margin.bottom - 6}
    fontSize={15}
    fill="#838383"
    textAnchor="start"
  >
    Source: Laboratory-Acquired Infection Database; American Biological Safety Association
The Economist
  </text>

    </svg>
  );
}