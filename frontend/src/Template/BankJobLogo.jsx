import React from "react";

export default function BankJobLogo({ className = "" }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 360 360"
      role="img"
      aria-label="Bank"
    >
      <rect width="360" height="360" fill="#ffffff" />
      <path d="M38 105 180 2l142 103h-45L180 35 83 105z" fill="#1f6fb0" />
      <path d="M180 2 322 105h-45L180 35z" fill="#2a3f89" />
      <rect x="161" y="58" width="38" height="10" fill="#19afd6" />
      <rect x="137" y="88" width="44" height="10" fill="#19afd6" />
      <rect x="220" y="88" width="43" height="10" fill="#2a3f89" />
      <path d="M31 159 65 126l34 33H76v80H54v-80z" fill="#f9a51a" />
      <path d="M76 159v80H54v-80H31l34-33v113h34v-80z" fill="#f58220" />
      <path d="M88 119h38v124l-38 6z" fill="#19afd6" />
      <path d="M135 102h38v139l-38 8z" fill="#176dad" />
      <path d="M181 76h38v158l-38 8z" fill="#19afd6" />
      <path d="M227 102h38v119l-38 15z" fill="#2a3f89" />
      <path d="M274 119h37v84l-37 13z" fill="#2a3f89" />
      <path d="M90 250c68 1 149-13 222-53v52H90z" fill="#109a4a" />
      <circle cx="300" cy="208" r="29" fill="#f9a51a" />
      <path d="M271 208a29 29 0 0 0 58 0z" fill="#f58220" />
      <rect y="260" width="360" height="16" rx="8" fill="#1f6fb0" />
      <path d="M307 260h45a8 8 0 0 1 8 8 8 8 0 0 1-8 8h-45z" fill="#2a3f89" />
      <text
        x="180"
        y="341"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="58"
        fontWeight="800"
        fill="#2a3f89"
      >
        BANK
      </text>
    </svg>
  );
}
