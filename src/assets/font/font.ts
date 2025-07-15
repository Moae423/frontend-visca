import localFont from "next/font/local";

export const Switzer = localFont({
  src: [
    {
      path: "./Switzer/Switzer-Variable.woff",
      style: "variable",
      weight: "100 900", // kalau variable font
    },
    {
      path: "./Switzer/Switzer-Variable.woff2",
      style: "variable",
      weight: "100 900", // kalau variable font
    },
  ],

  display: "swap",
});

export const Boska = localFont({
  src: [
    {
      path: "./Boska/Boska-Variable.woff",
      style: "variable",
      weight: "100 900",
    },
    {
      path: "./Boska/Boska-Variable.woff2",
      style: "variable",
      weight: "100 900",
    },
  ],
  display: "swap",
});
