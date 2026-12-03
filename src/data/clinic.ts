// All facts come from veon/client.json (ids in comments). Nothing here is invented.
import arsen from "../assets/doctors/arsen.jpg";
import galyna from "../assets/doctors/galyna.jpg";
import stepan from "../assets/doctors/stepan.jpg";
import kashivska from "../assets/doctors/kashivska.jpg";
import savaryn from "../assets/doctors/savaryn.jpg";
import fedorniak from "../assets/doctors/fedorniak.jpg";
import lytynska from "../assets/doctors/lytynska.jpg";
import voloshchuk from "../assets/doctors/voloshchuk.jpg";
import pletynchuk from "../assets/doctors/pletynchuk.jpg";
import bodnarchuk from "../assets/doctors/bodnarchuk.jpg";
import yatsiv from "../assets/doctors/yatsiv.jpg";
import krutofist from "../assets/doctors/krutofist.jpg";
import postoi from "../assets/doctors/postoi.jpg";
import type { ImageMetadata } from "astro";

export const clinic = {
  name: "Сімейна стоматологія Мельничука",
  // company.contacts
  phones: [
    { label: "+380 67 299 70 80", href: "tel:+380672997080" },
    { label: "+380 99 299 70 80", href: "tel:+380992997080" },
  ],
  viber: "viber://chat/?number=%2B380672997080",
  telegram: "https://t.me/melfamdent",
  email: "melfamdent@gmail.com",
  city: "м. Івано-Франківськ",
  street: "вул. Андрія Мельника, 9а",
  hours: "Пн–Сб 9:00–19:00",
  maps: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Івано-Франківськ, вулиця Андрія Мельника, 9а"),
  instagram: "https://www.instagram.com/melfamdent/",
  facebook: "https://www.facebook.com/melfamdent",
  barb: "https://barb.ua/uk/ivano-frankovsk/med/stomatologiya/hirurgiya-implantologiya/implantatsiya-zubiv",
};

export interface Doctor {
  name: string;
  short: string;
  role: string;
  degree?: string;
  photo: ImageMetadata;
}

// C-030, C-002, C-024
export const leads: Doctor[] = [
  { name: "Мельничук Арсен Степанович", short: "Арсен Мельничук", role: "Головний лікар, стоматолог-ортопед I категорії", degree: "Кандидат медичних наук, доцент", photo: arsen },
  { name: "Мельничук Галина Михайлівна", short: "Галина Мельничук", role: "Терапевтична і дитяча стоматологія, вища категорія", degree: "Доктор медичних наук, професор, Заслужений лікар України", photo: galyna },
  { name: "Кашівська Роксолана Степанівна", short: "Роксолана Кашівська", role: "Стоматолог-терапевт", degree: "Кандидат медичних наук, доцент", photo: kashivska },
];

export const team: Doctor[] = [
  { name: "Мельничук Степан Степанович", short: "Степан Мельничук", role: "Стоматолог вищої категорії, рентгенолог", photo: stepan },
  { name: "Саварин Вікторія Сергіївна", short: "Вікторія Саварин", role: "Стоматолог", photo: savaryn },
  { name: "Федорняк Ігор Іванович", short: "Ігор Федорняк", role: "Ортодонт", photo: fedorniak },
  { name: "Постой Дар'я Володимирівна", short: "Дар'я Постой", role: "Ортодонт", photo: postoi },
  { name: "Літинська Оксана Василівна", short: "Оксана Літинська", role: "Дитячий стоматолог", photo: lytynska },
  { name: "Боднарчук Надія Олегівна", short: "Надія Боднарчук", role: "Дитячий стоматолог", photo: bodnarchuk },
  { name: "Волощук Роман Олегович", short: "Роман Волощук", role: "Ендодонтист", photo: voloshchuk },
  { name: "Плетинчук Юрій Ігорович", short: "Юрій Плетинчук", role: "Реставратор", photo: pletynchuk },
  { name: "Яців Тарас Зіновійович", short: "Тарас Яців", role: "Хірург", photo: yatsiv },
  { name: "Крутофіст Ігор Васильович", short: "Ігор Крутофіст", role: "Анестезіолог вищої категорії", photo: krutofist },
];

// Order on the old site (C-001): the wall shows every doctor once.
export const wall: Doctor[] = [leads[0], leads[1], team[0], leads[2], ...team.slice(1)];
export const kidsDoctors: Doctor[] = [team[4], team[5]];

export interface Stage {
  id: string;
  title: string;
  services: string[];
  price: { what: string; value: string };
  anchor?: { href: string; text: string };
}

// «Лінія родини» (concept 8.1): prices C-018…C-023
export const stages: Stage[] = [
  {
    id: "first",
    title: "Перші зуби",
    services: ["Дитяча стоматологія", "Адаптаційний прийом", "Лікування під наркозом"],
    price: { what: "Адаптаційний прийом", value: "650 грн" },
    anchor: { href: "#kids", text: "Як ми приймаємо дітей" },
  },
  {
    id: "straight",
    title: "Рівні зуби",
    services: ["Ортодонтія", "Брекети", "Гігієна для підлітків 17–20 років"],
    price: { what: "Металеві брекети, 1 щелепа", value: "32 000 грн" },
  },
  {
    id: "healthy",
    title: "Здорові зуби",
    services: ["Терапія", "Лікування каналів", "Пародонтологія", "Професійна гігієна", "Відбілювання"],
    price: { what: "Професійна гігієна", value: "від 3 400 грн" },
  },
  {
    id: "new",
    title: "Нові зуби",
    services: ["Імплантація", "Протезування", "Хірургія"],
    price: { what: "Імплант Osstem", value: "від 26 000 грн" },
  },
];

export const familyRow = {
  title: "Для всієї родини",
  services: ["Діагностика", "Рентген і КТ", "Наркоз"],
  price: { what: "КТ обох щелеп", value: "від 1 300 грн" },
};

// C-019…C-023, different from the stage prices above
export const priceRows = [
  { what: "Професійна гігієна, складна", value: "4 800 грн" },
  { what: "Керамічні брекети, 1 щелепа", value: "40 000 грн" },
  { what: "Імплант Straumann, Швейцарія", value: "від 31 200 грн" },
  { what: "Відбілювання апаратом Beyond, 2 щелепи", value: "7 700 грн" },
  { what: "Керамічний вінір", value: "18 200 грн" },
  { what: "КТ обох щелеп 360°", value: "1 600 грн" },
];

// C-017
export const priceSections = [
  "Дитяча", "Терапія", "Ендодонтія", "Відбілювання", "Пародонтологія",
  "Ортодонтія", "Ортопедія", "Хірургія", "Наркоз", "Рентген",
];
