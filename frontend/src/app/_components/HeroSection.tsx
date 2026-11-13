"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

/* =========================================================================
   COMPANY LOGOS (Inline SVG Components)
   ========================================================================= */

function LuxotticaLogo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="-1.5 -1.5 210.8 52"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Luxottica"
      role="img"
    >
      <title>Luxottica</title>
      <path
        fill="#00447C"
        d="M 193.31,6.62 C 195.03,6.62 196.42,5.23 196.42,3.51 C 196.42,1.79 195.03,0.39 193.31,0.39 C 191.59,0.39 190.2,1.79 190.2,3.51 C 190.2,5.23 191.59,6.62 193.31,6.62 M 193.34,0.86 C 194.79,0.86 195.97,2.04 195.97,3.51 C 195.97,4.97 194.79,6.15 193.34,6.15 C 191.88,6.15 190.7,4.97 190.7,3.51 C 190.7,2.04 191.88,0.86 193.34,0.86 M 192.5,3.74 L 193.5,3.74 C 193.68,3.74 193.81,3.76 193.89,3.8 C 194.05,3.87 194.12,4.01 194.13,4.23 L 194.16,4.77 C 194.16,4.89 194.17,4.98 194.18,5.02 C 194.19,5.07 194.2,5.11 194.22,5.13 L 194.76,5.13 L 194.76,5.06 C 194.68,5.03 194.64,4.96 194.61,4.86 C 194.6,4.8 194.58,4.71 194.58,4.58 L 194.56,4.15 C 194.56,3.96 194.52,3.82 194.46,3.74 C 194.4,3.65 194.3,3.59 194.17,3.53 C 194.32,3.46 194.43,3.36 194.51,3.24 C 194.59,3.11 194.63,2.95 194.63,2.76 C 194.63,2.38 194.48,2.13 194.17,1.99 C 194.01,1.92 193.81,1.88 193.56,1.88 L 192.06,1.88 L 192.06,5.13 L 192.5,5.13 L 192.5,3.74 z M 192.5,2.26 L 193.57,2.26 C 193.72,2.26 193.84,2.28 193.93,2.33 C 194.1,2.41 194.18,2.57 194.18,2.8 C 194.18,3.02 194.12,3.16 194,3.25 C 193.88,3.33 193.72,3.37 193.51,3.37 L 192.5,3.37 L 192.5,2.26 z M 56.5,24.59 C 56.27,24.25 56.38,23.79 56.61,23.5 L 68.86,8.61 C 69.6,7.83 70.11,6.83 70.45,5.82 C 70.76,4.45 70.38,2.99 69.51,1.93 C 68.64,0.89 67.24,0.21 65.96,0.51 C 64,0.65 62.81,2.6 61.69,4.01 L 54.04,14.14 C 53.14,15.39 52.27,16.48 51.25,17.59 C 50.69,17.81 50.2,17.46 49.94,17.04 L 39.43,3.03 L 38.01,1.39 C 36.93,0.45 35.3,0.18 34.18,0.57 C 32.6,0.88 31.68,2.29 31.34,3.74 L 31.31,21.74 C 31.48,22.98 31.04,23.99 30.57,24.98 C 29.41,27.14 26.86,28.1 24.61,27.87 C 22.51,27.55 20.26,25.74 19.86,23.61 L 19.86,4.73 C 19.71,3.98 19.65,3.19 19.31,2.54 C 18.52,1.07 16.98,0.33 15.48,0.35 C 14.02,0.54 12.65,1.4 12.03,2.76 C 11.92,3.06 11.81,3.37 11.71,3.69 L 11.71,21.42 C 11.71,23.34 12,25.16 12.63,26.84 C 14.1,31.38 18.75,34.53 23.24,35.32 C 28.15,36.23 33.32,34.51 36.65,30.34 C 39.46,26.54 39.11,21.34 39.11,16.33 L 39.27,16.11 C 41.02,17.91 42.47,20.04 44.08,22.02 C 44.53,22.75 45.38,23.32 45.29,24.32 C 43.6,26.66 41.67,28.98 39.93,31.21 L 32,41.01 C 31.37,42.05 31.07,43.58 31.61,44.78 C 32.41,46.26 33.98,47.28 35.71,47.25 C 37.24,47.19 38.42,45.74 39.33,44.68 L 47.85,33.95 L 50.1,31.16 C 50.35,30.78 50.76,30.56 51.19,30.67 C 52.9,32.38 54.11,34.35 55.68,36.25 L 63.11,45.99 C 63.77,46.88 64.93,47.33 66.07,47.52 C 67.7,47.67 68.97,46.81 69.85,45.5 C 70.61,44.32 70.42,42.4 69.73,41.28 L 56.5,24.59 z M 26.58,39.44 L 8.92,39.42 C 8,39.5 8.03,38.88 7.88,38.55 L 7.88,5.33 C 7.86,4.34 7.69,3.39 7.28,2.59 C 6.45,1.18 4.98,0.18 3.23,0.46 C 1.73,0.7 0.54,1.75 0.06,3.19 L 0,43.85 L 0.22,44.62 C 0.58,45.82 1.95,46.96 3.23,47.19 L 26.58,47.19 C 27.66,46.92 28.62,46.34 29.26,45.33 C 29.88,44.39 29.92,42.82 29.42,41.83 C 28.86,40.67 27.67,39.8 26.58,39.44 M 145.4,12.29 C 143.12,12.29 141.2,13.82 141.2,15.7 L 141.23,44.49 C 141.23,46.37 143.08,47.9 145.36,47.9 C 147.64,47.9 149.49,46.37 149.49,44.49 L 149.53,15.7 C 149.53,13.82 147.68,12.29 145.4,12.29 M 204.82,1.5 C 202.81,1.08 201.2,2.15 200.06,3.41 C 197.29,6.86 194.7,10.47 192.19,14.03 L 182.62,27.22 C 179.52,31.44 176.3,35.96 173.15,40.19 C 172.15,40.2 171.19,39.89 170.36,39.58 C 164.69,37.61 159.94,31.95 159.7,25.9 C 159,20.18 161.64,15.17 166.04,11.78 C 167.61,10.68 169.35,9.63 171.35,9.27 C 174.86,7.96 179.15,8.78 182.51,10.04 C 183.41,10.28 184.7,10.55 185.57,9.82 C 186.85,9.48 187.6,8.05 187.92,6.86 C 188.27,4.9 187.12,3.11 185.68,2.21 C 178.78,-1.13 169.31,-0.45 162.87,3.52 C 154.84,8.19 149.83,17.29 150.9,27 C 151.72,36.43 159.26,45.26 168.4,47.85 C 171.56,48.38 176,50.34 178.62,47.25 C 185.46,37.99 191.83,28.43 198.86,19.17 L 199.13,19.12 C 199.16,19.19 199.31,19.27 199.41,19.39 L 199.43,45.12 C 199.43,47 201.39,48.52 203.67,48.52 C 205.95,48.52 207.8,47 207.8,45.12 L 207.83,4.34 C 207.36,3 206.12,1.81 204.82,1.5 M 146.47,0.84 L 146.47,0.79 L 110.14,0.79 C 109.47,0.9 108.38,1.37 107.85,1.67 C 106.71,2.72 106.08,4.23 106.49,5.82 C 106.67,7.28 107.74,8.83 109.51,9.08 C 109.61,9.08 110.25,9.09 114.8,9.09 C 115.04,9.13 115.5,9.27 115.54,9.76 L 115.78,44.45 C 115.78,46.33 117.42,47.85 119.7,47.85 C 121.98,47.85 123.76,46.33 123.76,44.45 L 123.82,10.2 L 123.93,9.71 C 124.09,9.39 124.31,9.28 124.64,9.1 L 128.91,9.1 C 129.16,9.21 129.72,9.44 129.68,10.13 L 129.67,44.48 C 129.67,46.36 131.52,47.88 133.8,47.88 C 136.07,47.88 137.92,46.36 137.92,44.48 L 137.93,9.76 C 138.03,9.49 138.3,9.22 138.59,9.1 L 144.71,9.1 C 146.35,9.1 148.09,8.66 149.04,7.35 C 149.79,6.36 150.01,4.94 149.69,3.69 C 149.13,2.31 147.87,1.09 146.47,0.84 M 88.41,0 C 75.03,0 64.19,10.85 64.19,24.23 C 64.19,37.62 75.03,48.47 88.41,48.47 C 101.78,48.47 112.63,37.62 112.63,24.23 C 112.63,10.85 101.78,0 88.41,0 M 88.34,40.42 C 79.41,40.42 72.16,33.17 72.16,24.23 C 72.16,15.3 79.41,8.05 88.34,8.05 C 97.27,8.05 104.51,15.3 104.51,24.23 C 104.51,33.17 97.27,40.42 88.34,40.42"
      />
    </svg>
  );
}

function YaskawaLogo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 182 33"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="YASKAWA"
      role="img"
    >
      <title>YASKAWA</title>
      <g fill="#0056B9">
        <path d="M80.8,16.5c2.6,3.1,5.9,8.8,7.9,13.1h7.7c-2.2-5-6.6-11.7-9-14.4c3.4-3.6,6.3-7.6,8.8-12h-7.7c-2.2,3.8-4.7,7.3-7.7,10.5V3.4h-6.6v26.3h6.6V16.5" />
        <path d="M20.3,3.4C19,7,17.4,10.5,15.5,13.8c-1.9-3.3-3.6-6.8-4.8-10.4H3.3c2.2,5.7,5.2,11,9,15.8v10.5h6.6V19.2c3.8-4.8,6.8-10.1,9-15.8H20.3" />
        <path d="M33.9,3.4c-3.3,6.6-7.2,17.8-9.2,26.3h7c0.3-1.4,0.7-2.9,1.1-4.4h9.3c0.4,1.5,0.8,3,1.1,4.4h7c-2-8.6-6-19.8-9.2-26.3H33.9 M34.2,20.1c1-3.4,2.1-6.9,3.2-10c1.1,3.2,2.2,6.6,3.2,10H34.2z" />
        <path d="M66.2,15.7L60,13.1c-1.5-0.7-2.2-1.1-2.2-2.2c0-1.3,0.5-1.8,1.5-2c2-0.3,6.2,0,10.1,0.9V4c-2.9-0.5-5.8-0.8-8.8-0.8c-1.5,0-3,0.1-4.4,0.3C52.7,4.1,51,6.2,51,10.6c0,3.1,1.1,5.5,4.2,6.8l6.2,2.6c1.5,0.7,2.2,1.1,2.2,2.2c0,1.3-0.5,1.8-1.5,2c-1.7,0.2-6.1,0-10.1-0.9v5.8c2.9,0.5,5.8,0.8,8.8,0.8c1.5,0,3-0.1,4.4-0.4c3.5-0.6,5.2-2.6,5.2-7.1C70.3,18.9,69.2,17,66.2,15.7" />
        <path d="M103.8,3.4c-3.3,6.6-7.2,17.8-9.2,26.3h7c0.3-1.4,0.7-2.9,1.1-4.4h9.3c0.4,1.5,0.8,3,1.1,4.4h7c-2-8.6-5.9-19.8-9.2-26.3H103.8 M104.2,20.1c1-3.4,2.1-6.9,3.2-10c1.1,3.2,2.2,6.6,3.2,10H104.2z" />
        <path d="M147.9,3.4c-1,5.4-2.4,12-4,17.8c-1.6-5.9-3.2-12.5-4.1-17.8h-6.4c-1,5.3-2.5,11.9-4.1,17.8c-1.5-5.9-3-12.4-4-17.8h-7c1.7,7.9,5,19.3,7.4,26.3h7.2c1.1-3.9,2.4-9.2,3.6-14.4c1.2,5.2,2.5,10.4,3.6,14.4h7.2c2.4-7,5.7-18.4,7.4-26.3H147.9" />
        <path d="M171.7,29.7h7c-2-8.6-5.9-19.8-9.2-26.3h-7c-3.3,6.6-7.3,17.8-9.2,26.3h7c0.3-1.4,0.7-2.9,1.1-4.4h9.3C171,26.8,171.4,28.4,171.7,29.7 M162.8,20.1c1-3.4,2.1-6.9,3.2-10c1.1,3.2,2.2,6.6,3.2,10H162.8z" />
      </g>
    </svg>
  );
}

function MetrieLogo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 135 32"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Metrie"
      role="img"
    >
      <title>Metrie</title>
      <rect
        x="1"
        y="2"
        width="28"
        height="28"
        rx="5"
        stroke="#4A5568"
        strokeWidth="2.2"
        fill="none"
      />
      <path
        d="M8 22V10h3l3.5 6.5L18 10h3v12h-2.5v-7.5L15.3 20h-1.6L10.5 14.5V22H8z"
        fill="#2D3748"
      />
      <text
        x="38"
        y="22.5"
        fill="#2D3748"
        fontSize="17.5"
        fontWeight="600"
        letterSpacing="2.8"
        fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      >
        METRIE
      </text>
    </svg>
  );
}

function GoogleLogo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 272 92"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Google"
      role="img"
    >
      <title>Google</title>
      <path
        fill="#EA4335"
        d="M115.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18C71.25 34.32 81.24 25 93.5 25s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44S80.99 39.2 80.99 47.18c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"
      />
      <path
        fill="#FBBC05"
        d="M163.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.85 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"
      />
      <path
        fill="#4285F4"
        d="M209.75 26.34v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.25zm-8.56 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z"
      />
      <path fill="#34A853" d="M225 3v65h-9.5V3h9.5z" />
      <path
        fill="#EA4335"
        d="M262.02 54.48l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.19 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-23.27-7.98l19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-11.84 4.37-11.59 12.93z"
      />
      <path
        fill="#4285F4"
        d="M35.29 41.41V32H67c.31 1.64.47 3.58.47 5.68 0 7.06-1.93 15.79-8.15 22.01-6.05 6.3-13.78 9.66-24.02 9.66C16.32 69.35.36 53.89.36 34.91.36 15.93 16.32.47 35.3.47c10.5 0 17.98 4.12 23.6 9.49l-6.64 6.64c-4.03-3.78-9.49-6.72-16.97-6.72-13.86 0-24.7 11.17-24.7 25.03 0 13.86 10.84 25.03 24.7 25.03 8.99 0 14.11-3.61 17.39-6.89 2.66-2.66 4.41-6.46 5.1-11.65l-22.49.01z"
      />
    </svg>
  );
}

function SnowflakeLogo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 156 32"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Snowflake"
      role="img"
    >
      <title>Snowflake</title>
      <g transform="translate(0, 1) scale(1.25)">
        <path
          fill="#29B5E8"
          d="M7.6 12.4c.04-.15.08-.3.08-.46 0-.11-.04-.23-.04-.34-.11-.34-.3-.65-.65-.84l-4.87-2.78c-.68-.38-1.56-.15-1.94.53-.38.69-.15 1.56.53 1.94l2.7 1.56-2.7 1.56c-.69.38-.91 1.26-.53 1.94.38.69 1.25.91 1.94.53l4.83-2.77c.34-.27.57-.53.65-.87zm1.33 2.63c-.27-.04-.57.04-.84.19l-4.83 2.78c-.69.38-.91 1.25-.53 1.94.38.68 1.25.91 1.94.53l2.7-1.56v3.12c0 .8.65 1.41 1.45 1.41.8 0 1.4-.65 1.4-1.41v-5.59c0-.76-.56-1.37-1.29-1.41zm4.95-6.09c.26.04.57-.04.83-.19l4.84-2.78c.68-.38.91-1.25.53-1.94-.38-.68-1.26-.91-1.94-.53l-2.7 1.56V1.97c0-.8-.65-1.4-1.45-1.4-.8 0-1.45.6-1.45 1.4v5.56c0 .76.61 1.37 1.34 1.41zM3.26 5.97l4.84 2.78c.26.15.53.19.83.19.73-.04 1.34-.68 1.34-1.41V1.97c0-.8-.65-1.4-1.41-1.4-.8 0-1.45.65-1.45 1.4v3.12l-2.7-1.56c-.69-.38-1.56-.15-1.94.53-.42.65-.19 1.52.49 1.9zm9.1 6.01a.41.41 0 00-.12-.26l-.57-.58a.35.35 0 00-.27-.11.41.41 0 00-.26.11l-.57.57a.41.41 0 00-.12.27c0 .08.04.19.12.27l.57.57c.07.07.15.11.26.11.08 0 .19-.04.27-.11l.57-.57c.08-.08.12-.19.12-.27zm1.59.54L11.94 14.53c-.04.04-.15.11-.23.11h-.61a.41.41 0 01-.27-.11L8.82 12.51a.41.41 0 01-.08-.23v-.6c0-.08.04-.2.12-.27l2.01-2.02a.41.41 0 01.27-.11h.61c.1 0 .19.04.27.11l2.01 2.02a.35.35 0 01.12.27v.6c-.08.08-.12.2-.2.23zm5.6 5.44l-4.84-2.78c-.26-.15-.57-.19-.83-.15-.73.04-1.34.68-1.34 1.41v5.55c0 .8.65 1.41 1.41 1.41.8 0 1.45-.65 1.45-1.41v-3.12l2.7 1.56c.68.38 1.56.15 1.94-.53.42-.65.19-1.52-.49-1.94zm2.54-7.53l-2.7 1.56 2.7 1.56c.68.38.91 1.25.53 1.94-.38.68-1.25.91-1.94.53l-4.83-2.78a1.64 1.64 0 01-.65-.8c-.04-.15-.07-.3-.07-.45 0-.12.04-.23.04-.35.11-.34.34-.64.64-.83l4.84-2.78c.68-.38 1.56-.15 1.94.53.46.61.19 1.48-.5 1.86z"
        />
      </g>
      <text
        x="36"
        y="21.5"
        fill="#29B5E8"
        fontSize="17"
        fontWeight="600"
        letterSpacing="-0.3"
        fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      >
        snowflake
      </text>
    </svg>
  );
}

function DatabricksLogo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 152 30"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Databricks"
      role="img"
    >
      <title>Databricks</title>
      <g transform="translate(0, 3) scale(1)">
        <path
          fill="#FF3621"
          d="M.95 14.18L12 20.4l9.92-5.55v2.21L12 22.66l-10.48-5.96-.57.3v.78L12 24l11.05-6.22v-4.32l-.52-.3L12 19.12 2.13 13.47v-2.21L12 16.8l11.05-6.21V6.32l-.52-.31L12 11.97 2.65 6.68 12 1.39l7.76 4.37.67-.41v-.57L12 0 .95 6.27v.72L12 13.2l9.92-5.55v2.26L12 15.52 1.52 9.56l-.57.31Z"
        />
      </g>
      <text
        x="32"
        y="20.5"
        fill="#1B2733"
        fontSize="17"
        fontWeight="700"
        letterSpacing="-0.4"
        fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      >
        databricks
      </text>
    </svg>
  );
}

function AwsLogo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 76 44"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Amazon Web Services"
      role="img"
    >
      <title>Amazon Web Services</title>
      <g transform="translate(4, 2) scale(1.4)">
        <path
          fill="#232F3E"
          d="M6.76 10.04c0 .3.03.53.09.7.06.18.14.37.26.58.04.06.05.13.05.18 0 .08-.05.16-.15.24l-.5.34a.38.38 0 01-.21.07c-.08 0-.16-.04-.24-.11a2.47 2.47 0 01-.29-.38 6.18 6.18 0 01-.25-.47c-.62.74-1.4 1.1-2.34 1.1-.67 0-1.21-.19-1.6-.57-.4-.39-.6-.9-.6-1.54 0-.68.24-1.23.73-1.64.49-.42 1.13-.62 1.96-.62.27 0 .55.02.84.06.3.04.6.1.92.18v-.58c0-.61-.13-1.03-.38-1.28-.25-.25-.68-.37-1.3-.37-.28 0-.57.03-.86.1-.3.08-.58.17-.86.28a2.29 2.29 0 01-.28.1.49.49 0 01-.13.03c-.11 0-.17-.08-.17-.25v-.39c0-.13.02-.22.06-.28a.6.6 0 01.22-.17c.28-.14.62-.26 1.01-.36a4.84 4.84 0 011.24-.15c.95 0 1.65.22 2.1.65.43.43.66 1.08.66 1.96v2.59zm-3.24 1.21c.26 0 .53-.05.82-.14.29-.1.54-.27.76-.51.13-.15.22-.32.27-.51.05-.19.08-.43.08-.7v-.33a6.66 6.66 0 00-.73-.14 6.02 6.02 0 00-.75-.05c-.54 0-.93.1-1.2.32-.26.22-.38.52-.38.92 0 .37.09.65.29.84.19.2.47.3.84.3zm6.41.86c-.14 0-.24-.02-.3-.08-.07-.05-.12-.16-.17-.31L7.59 5.55a1.4 1.4 0 01-.08-.32c0-.13.07-.2.2-.2h.78c.15 0 .25.03.3.08.07.05.12.16.17.31l1.34 5.29 1.24-5.29c.04-.16.09-.26.15-.31a.55.55 0 01.32-.08h.64c.15 0 .26.03.32.08.06.05.12.16.15.31l1.26 5.35 1.38-5.35c.05-.16.1-.26.16-.31a.52.52 0 01.31-.08h.75c.12 0 .2.06.2.2 0 .04-.01.08-.02.13a1.14 1.14 0 01-.06.2l-1.92 6.17c-.05.16-.1.26-.17.31a.51.51 0 01-.3.08h-.69c-.15 0-.26-.02-.32-.08-.06-.06-.12-.16-.15-.32l-1.24-5.15-1.23 5.14c-.04.16-.09.26-.15.32-.07.06-.18.08-.32.08zm10.26.22c-.42 0-.83-.05-1.23-.15-.4-.09-.71-.2-.92-.32-.13-.07-.21-.15-.25-.22a.56.56 0 01-.04-.22v-.41c0-.17.06-.25.18-.25.05 0 .1.01.14.03.05.01.12.04.2.08.27.11.57.21.88.27.32.07.63.1.95.1.5 0 .9-.09 1.17-.27a.86.86 0 00.41-.75.78.78 0 00-.21-.56c-.15-.15-.42-.29-.81-.42l-1.16-.36c-.58-.18-1.01-.45-1.28-.81a1.9 1.9 0 01-.4-1.16c0-.33.08-.63.22-.88.14-.26.33-.48.57-.66.24-.18.51-.32.83-.41.32-.1.66-.14 1.01-.14.17 0 .36.01.53.03.19.03.35.06.52.09.16.04.31.08.46.13.14.05.25.1.33.14a.69.69 0 01.24.2c.05.08.08.17.08.27v.37c0 .17-.07.26-.19.26a.83.83 0 01-.3-.1 3.65 3.65 0 00-1.53-.31c-.46 0-.82.07-1.07.22-.24.15-.37.39-.37.71 0 .23.08.42.24.57.16.15.45.3.87.44l1.14.36c.57.18.99.44 1.24.76.24.33.36.71.36 1.12 0 .34-.07.66-.2.93-.15.27-.34.51-.59.7-.25.2-.54.34-.89.45-.35.11-.73.16-1.14.16z"
        />
        <path
          fill="#FF9900"
          d="M21.7 16.21c-2.63 1.94-6.44 2.97-9.72 2.97-4.6 0-8.74-1.7-11.87-4.53-.25-.22-.03-.53.27-.35 3.39 1.96 7.56 3.15 11.88 3.15 2.91 0 6.11-.6 9.06-1.85.44-.2.81.29.38.61z"
        />
        <path
          fill="#FF9900"
          d="M22.79 14.96c-.33-.43-2.22-.2-3.07-.1-.26.03-.3-.2-.07-.36 1.5-1.06 3.97-.75 4.26-.4.28.36-.08 2.82-1.49 4-.21.19-.42.1-.32-.14.32-.8 1.03-2.58.69-3z"
        />
      </g>
    </svg>
  );
}

function MicrosoftLogo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 130 28"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Microsoft"
      role="img"
    >
      <title>Microsoft</title>
      <g transform="translate(1, 4)">
        <rect x="0" y="0" width="9.5" height="9.5" fill="#F25022" />
        <rect x="11" y="0" width="9.5" height="9.5" fill="#7FBA00" />
        <rect x="0" y="11" width="9.5" height="9.5" fill="#00A4EF" />
        <rect x="11" y="11" width="9.5" height="9.5" fill="#FFB900" />
      </g>
      <text
        x="32"
        y="19.5"
        fill="#5E5E5E"
        fontSize="17.5"
        fontWeight="600"
        letterSpacing="-0.2"
        fontFamily="'Segoe UI', system-ui, -apple-system, sans-serif"
      >
        Microsoft
      </text>
    </svg>
  );
}

type Slide = {
  image: string;
  title: string;
  description: string;
  button: string;
  href: string;
};

const slides: Slide[] = [
  {
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=90",
    title: "Custom Software & Web Solutions",
    description:
      "End-to-end development of high-performance web, mobile apps, and enterprise SaaS platforms.",
    button: "Software Engineering",
    href: "/solutions#software-engineering",
  },
  {
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=90",
    title: "AI & Intelligent Automation",
    description:
      "Deploying machine learning models, smart workflows, and LLMs that solve complex problems.",
    button: "AI & Automation",
    href: "/solutions#ai-automation",
  },
  {
    image:
      "https://plus.unsplash.com/premium_photo-1683120968693-9af51578770e?auto=format&fit=crop&w=1200&q=90",
    title: "Cloud Architecture & DevOps",
    description:
      "Scalable multi-cloud deployments, containerization, and automated zero-downtime CI/CD pipelines.",
    button: "Cloud Infrastructure",
    href: "/solutions#cloud-infrastructure",
  },
  {
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=90",
    title: "Data Engineering & Analytics",
    description:
      "Transforming complex, raw enterprise data into real-time dashboards and predictive insights.",
    button: "Data Solutions",
    href: "/solutions#data-solutions",
  },
  {
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=90",
    title: "Cybersecurity & IT Consulting",
    description:
      "Safeguarding digital assets, zero-trust security frameworks, and seamless system integration.",
    button: "Security & Consulting",
    href: "/solutions#security-consulting",
  },
];

const clientLogos = [
  { id: "luxottica", name: "Luxottica", Component: LuxotticaLogo },
  { id: "yaskawa", name: "Yaskawa", Component: YaskawaLogo },
  { id: "metrie", name: "Metrie", Component: MetrieLogo },
  { id: "google", name: "Google", Component: GoogleLogo },
  { id: "snowflake", name: "Snowflake", Component: SnowflakeLogo },
  { id: "databricks", name: "Databricks", Component: DatabricksLogo },
  { id: "aws", name: "AWS", Component: AwsLogo },
  { id: "microsoft", name: "Microsoft", Component: MicrosoftLogo },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentSlide((previous) => (previous + 1) % slides.length);
    }, 3000);

    return () => clearTimeout(timer);
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((previous) => (previous + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrentSlide(
      (previous) => (previous - 1 + slides.length) % slides.length,
    );
  };

  const activeSlide = slides[currentSlide] || slides[0];

  return (
    <main className="relative min-h-[680px] w-full overflow-hidden bg-[#fbfaf8] text-gray-900 pt-16 sm:pt-20">
      {/* Bottom perspective grid */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[55%] overflow-hidden">
        <div className="hero-grid absolute left-1/2 h-[180%] w-[150%] -translate-x-1/2" />
      </div>

      {/* Main content */}
      <div className="relative z-10 mx-auto flex min-h-[660px] lg:min-h-[680px] w-full max-w-[1778px] items-center px-6 pb-12 pt-4 sm:px-10 lg:px-[4%] lg:pb-14 lg:pt-6">
        <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1fr)_345px] lg:gap-10 xl:gap-12">
          {/* Left */}
          <div className="relative z-20 flex flex-col justify-center pt-2 lg:pt-0">
            <h1 className="max-w-[900px] text-[35px] font-bold leading-[1.06] tracking-[-1.8px] text-gray-900 sm:text-[43px] md:text-[48px] lg:text-[50px] xl:text-[52px]">
              We Digitify Possibilities.{" "}
              <br className="hidden sm:block" />
              Ideas Into Intelligent Growth.
            </h1>

            <h2 className="mt-6 max-w-[900px] text-[15px] font-normal leading-[1.45] tracking-[-0.2px] text-gray-700 sm:text-[17px] lg:mt-6 lg:text-[18px]">
              Godigitify™ is a technology services and consulting company that combines AI, innovation, and engineering to deliver smart digital solutions for complex business challenges.
            </h2>

            <div className="mt-6 flex flex-wrap items-center gap-4 lg:mt-7">
              <Link
                href="/contact"
                className="rounded-[4px] bg-[#47216B] px-5 py-3 text-[16px] font-semibold text-white shadow-sm transition hover:-translate-y-px hover:bg-[#32174d] hover:shadow-md inline-flex items-center justify-center"
              >
                Talk to an Expert
              </Link>

              <button
                type="button"
                onClick={() => {
                  const section = document.getElementById("our-work");
                  if (section) {
                    section.scrollIntoView({ behavior: "smooth" });
                  } else {
                    window.location.href = "/#our-work";
                  }
                }}
                className="rounded-[4px] bg-gray-900 px-5 py-3 text-[16px] font-semibold text-white shadow-sm transition hover:-translate-y-px hover:bg-gray-800 hover:shadow-md cursor-pointer inline-flex items-center justify-center"
              >
                See Our Work
              </button>
            </div>

            {/* Company logos */}
            <div className="mt-16 flex w-full items-center gap-6 overflow-hidden lg:mt-[80px]">
              <div className="relative z-10 w-[175px] min-w-[175px] bg-[#fbfaf8] pr-4">
                <p className="whitespace-nowrap text-[14px] leading-[1.45] text-gray-700">
                  Supporting data teams at
                  <br />
                  enterprise organizations:
                </p>
              </div>

              <div className="relative flex-1 overflow-hidden">
                <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-8 bg-gradient-to-r from-[#fbfaf8] to-transparent" />

                <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-8 bg-gradient-to-l from-[#fbfaf8] to-transparent" />

                <div className="company-track flex w-max items-center gap-12 sm:gap-16">
                  {[...clientLogos, ...clientLogos].map((client, index) => {
                    const Logo = client.Component;
                    return (
                      <div
                        key={`${client.id}-${index}`}
                        className="group flex min-w-[110px] items-center justify-center px-2 py-1 transition-transform duration-300 hover:scale-105"
                        title={client.name}
                      >
                        <Logo className="h-[24px] sm:h-[28px] w-auto max-w-[140px] opacity-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-105" />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right carousel */}
          <div className="relative z-20 mx-auto w-full max-w-[345px] lg:mx-0">
            <div className="relative aspect-[375/503] w-full overflow-hidden rounded-[9px] bg-[#10182e] shadow-[0_15px_45px_rgba(16,24,40,0.08)]">
              {slides.map((slide, index) => (
                <div
                  key={slide.title}
                  className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                    index === currentSlide
                      ? "translate-x-0 opacity-100"
                      : index < currentSlide
                        ? "-translate-x-full opacity-0"
                        : "translate-x-full opacity-0"
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    unoptimized
                    className="object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-b from-[#071027]/10 via-transparent to-[#071027]/95" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#061027]/15 via-transparent to-[#061027]/20" />
                </div>
              ))}

              {/* Progress */}
              <div className="absolute left-5 right-5 top-10 z-30 flex gap-[6px]">
                {slides.map((slide, index) => (
                  <button
                    key={slide.title}
                    type="button"
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className="h-[5px] flex-1 overflow-hidden rounded-full bg-white/30"
                  >
                    <span
                      className={`block h-full rounded-full bg-white transition-all duration-500 ${
                        index <= currentSlide ? "w-full" : "w-0"
                      }`}
                    />
                  </button>
                ))}
              </div>

              {/* Previous */}
              <button
                type="button"
                onClick={previousSlide}
                aria-label="Previous slide"
                className="absolute left-4 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/10 text-white transition hover:bg-black/30"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>

              {/* Next */}
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="absolute right-4 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/10 text-white transition hover:bg-black/30"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>

              {/* Card content */}
              <div className="absolute bottom-0 left-0 right-0 z-20 p-6 sm:p-7">
                <div key={activeSlide.title} className="content-fade">
                  <h2 className="max-w-[330px] text-[24px] font-bold leading-[1.08] tracking-[-0.7px] text-white sm:text-[26px]">
                    {activeSlide.title}
                  </h2>

                  <p className="mt-3 max-w-[330px] text-[15px] font-medium leading-[1.4] text-white">
                    {activeSlide.description}
                  </p>

                  <Link
                    href={activeSlide.href}
                    className="mt-7 inline-flex items-center gap-2 rounded-[5px] bg-white px-4 py-[9px] text-[13.5px] font-semibold text-[#47216B] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#47216B] hover:text-white hover:shadow-md active:translate-y-0 sm:mt-8 sm:px-5 sm:py-[10px] sm:text-[14px] cursor-pointer group"
                  >
                    <span>{activeSlide.button}</span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-grid {
          background-image:
            linear-gradient(
              to right,
              rgba(80, 91, 110, 0.16) 1px,
              transparent 1px
            ),
            linear-gradient(
              to bottom,
              rgba(80, 91, 110, 0.16) 1px,
              transparent 1px
            );
          background-size: 55px 42px;
          transform: perspective(650px) rotateX(62deg) scale(1.35);
          transform-origin: center top;
          opacity: 0.9;
          mask-image: linear-gradient(
            to bottom,
            transparent 0%,
            rgba(0, 0, 0, 0.45) 10%,
            black 55%,
            black 100%
          );
          -webkit-mask-image: linear-gradient(
            to bottom,
            transparent 0%,
            rgba(0, 0, 0, 0.45) 10%,
            black 55%,
            black 100%
          );
          animation: gridMove 2.5s linear infinite;
        }

        .company-track {
          animation: companyScroll 26s linear infinite;
        }

        .company-track:hover {
          animation-play-state: paused;
        }

        .content-fade {
          animation: contentFade 0.5s ease-out;
        }

        @keyframes gridMove {
          from {
            background-position: 0 0;
          }

          to {
            background-position: 0 84px;
          }
        }

        @keyframes companyScroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @keyframes contentFade {
          from {
            opacity: 0;
            transform: translateY(12px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 1023px) {
          .hero-grid {
            width: 180%;
            height: 120%;
            transform: perspective(650px) rotateX(62deg) scale(1.2);
          }
        }

        @media (max-width: 639px) {
          .hero-grid {
            width: 230%;
            height: 110%;
            background-size: 42px 35px;
            transform: perspective(500px) rotateX(62deg) scale(1.1);
          }

          .company-track {
            animation-duration: 16s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-grid,
          .company-track,
          .content-fade {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}