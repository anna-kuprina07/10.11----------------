
import realMadrid from "../assets/Real-Madrid.jpeg";
import barcelona from "../assets/Barcelona.jpeg";
import manchesterCity from "../assets/manchester.jpeg";

export const clubs = [
  {
    name: "Barcelona",
    city: "Barcelona",
    founded: "1899",
    logo: barcelona,
    achievements: [
      "5 Champions League",
      "28 La Liga",
      "32 Copa del Rey"
    ],
    players: [
      "Lamine Yamal",
      "Pedri",
      "Robert Lewandowski"
    ]
  },
  {
    name: "Real Madrid",
    city: "Madrid",
    founded: "1902",
    logo: realMadrid,
    achievements: [
      "15 Champions League",
      "36 La Liga",
      "20 Copa del Rey"
    ],
    players: [
      "Kylian Mbappe",
      "Vinicius Junior",
      "Jude Bellingham"
    ]
  },
  {
    name: "Manchester City",
    city: "Manchester",
    founded: "1880",
    logo: manchesterCity,
    achievements: [
      "1 Champions League",
      "10 Premier League",
      "7 FA Cup"
    ],
    players: [
      "Erling Haaland",
      "Phil Foden",
      "Rodri"
    ]
  }
];
