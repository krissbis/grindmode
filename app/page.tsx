// @ts-nocheck
"use client";

import React, { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "grindmode-krzysiu-v3";

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function makeId() {
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function dayIndex(dateString = todayISO()) {
  const date = new Date(`${dateString}T12:00:00`);
  return date.getDay();
}

function percent(value, max) {
  if (!max || Number(max) <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((Number(value) / Number(max)) * 100)));
}

function priorityValue(priority) {
  if (priority === "wysoki") return 3;
  if (priority === "średni") return 2;
  return 1;
}

function baseTodayTasks(date = todayISO()) {
  const day = dayIndex(date);

  const tasks = [
    {
      title: "Sen minimum 8 godzin albo wcześniejsze odłożenie telefonu",
      category: "sen",
      minutes: 10,
      priority: "wysoki",
      date,
      done: false,
    },
    {
      title: "30–60 minut działania pod zarobek: strona, oferta albo ciuchy",
      category: "kasa",
      minutes: 45,
      priority: "wysoki",
      date,
      done: false,
    },
  ];

  if (day === 1) {
    tasks.unshift({
      title: "Siłownia PUSH: klatka, barki, triceps",
      category: "trening",
      minutes: 60,
      priority: "wysoki",
      date,
      done: false,
    });
  } else if (day === 2) {
    tasks.unshift({
      title: "Trening piłki nożnej + 10 minut mobilności",
      category: "trening",
      minutes: 90,
      priority: "wysoki",
      date,
      done: false,
    });
  } else if (day === 3) {
    tasks.unshift({
      title: "Siłownia FULL BODY albo PULL: plecy, nogi, core",
      category: "trening",
      minutes: 60,
      priority: "wysoki",
      date,
      done: false,
    });
  } else if (day === 4) {
    tasks.unshift({
      title: "Trening piłki nożnej + regeneracja po treningu",
      category: "trening",
      minutes: 90,
      priority: "wysoki",
      date,
      done: false,
    });
  } else if (day === 6) {
    tasks.unshift({
      title: "Mecz: rozgrzewka, koncentracja, nawodnienie",
      category: "trening",
      minutes: 120,
      priority: "wysoki",
      date,
      done: false,
    });
  } else if (day === 0) {
    tasks.unshift({
      title: "Mecz albo regeneracja po meczu: rozciąganie + sen",
      category: "trening",
      minutes: 90,
      priority: "wysoki",
      date,
      done: false,
    });
  } else {
    tasks.unshift({
      title: "Aktywna regeneracja: spacer, mobilność albo lekki core",
      category: "sen",
      minutes: 20,
      priority: "średni",
      date,
      done: false,
    });
  }

  return tasks.map((task, index) => ({
    ...task,
    id: `starter-${date}-${index}`,
  }));
}

const starterData = {
  profile: {
    name: "Krzysiu",
    sport: "piłka nożna + siłownia",
    school: "1 klasa technikum — technik programista",
    moneyGoal: 2000,
    weeklyGymGoal: 2,
    weeklyFootballGoal: 2,
    sleepGoal: 8,
    mainFocus: "organizacja, sen, pieniądze i dyscyplina",
    chatGptEndpoint: "/api/mentor",
  },
  tasks: baseTodayTasks(),
  gymPlan: {
    poniedziałek: "PUSH: klatka, barki, triceps. Główne ćwiczenie: wyciskanie na ławce.",
    środa: "FULL BODY albo PULL: plecy, nogi, core. Bez komplikowania — technika i regularność.",
  },
  footballPlan: {
    wtorek: "Trening piłki nożnej",
    czwartek: "Trening piłki nożnej",
    sobota: "Mecz",
    niedziela: "Mecz albo regeneracja, zależnie od terminarza",
  },
  bodyLogs: [
    {
      id: "body-1",
      date: todayISO(),
      weight: "",
      note: "Start śledzenia sylwetki",
    },
  ],
  sleepLogs: [
    {
      id: "sleep-1",
      date: todayISO(),
      hours: 8,
      quality: "dobry",
      water: true,
      phoneOff: false,
    },
  ],
  benchRecord: {
    current: "",
    target: "",
    note: "Śledzę tylko wyciskanie na ławce jako główny rekord siłowy.",
  },
  offers: [
    {
      id: "offer-1",
      date: todayISO(),
      company: "Przykładowa lokalna firma z okolic Nysy",
      service: "strona internetowa",
      status: "do wysłania",
    },
  ],
  earnings: [
    {
      id: "earning-1",
      date: todayISO(),
      source: "Sprzedaż ciucha",
      amount: 0,
      note: "Wpisz pierwszą sprzedaż",
    },
  ],
  clothes: [
    {
      id: "cloth-1",
      item: "Bluza / buty / koszulka",
      price: 80,
      status: "do wystawienia",
      platform: "Vinted / OLX",
    },
  ],
  schoolItems: [
    {
      id: "school-1",
      title: "Matematyka — przygotowanie przed sprawdzianem",
      subject: "matematyka",
      date: todayISO(),
      done: false,
    },
    {
      id: "school-2",
      title: "Przedmioty zawodowe — projekt lub zaległość",
      subject: "programowanie",
      date: todayISO(),
      done: false,
    },
  ],
};

function normalizeData(input) {
  const raw = input && typeof input === "object" ? input : {};

  return {
    ...starterData,
    ...raw,
    profile: {
      ...starterData.profile,
      ...(raw.profile && typeof raw.profile === "object" ? raw.profile : {}),
    },
    gymPlan: {
      ...starterData.gymPlan,
      ...(raw.gymPlan && typeof raw.gymPlan === "object" ? raw.gymPlan : {}),
    },
    footballPlan: {
      ...starterData.footballPlan,
      ...(raw.footballPlan && typeof raw.footballPlan === "object" ? raw.footballPlan : {}),
    },
    benchRecord: {
      ...starterData.benchRecord,
      ...(raw.benchRecord && typeof raw.benchRecord === "object" ? raw.benchRecord : {}),
    },
    tasks: Array.isArray(raw.tasks) ? raw.tasks : starterData.tasks,
    bodyLogs: Array.isArray(raw.bodyLogs) ? raw.bodyLogs : starterData.bodyLogs,
    sleepLogs: Array.isArray(raw.sleepLogs) ? raw.sleepLogs : starterData.sleepLogs,
    offers: Array.isArray(raw.offers) ? raw.offers : starterData.offers,
    earnings: Array.isArray(raw.earnings) ? raw.earnings : starterData.earnings,
    clothes: Array.isArray(raw.clothes) ? raw.clothes : starterData.clothes,
    schoolItems: Array.isArray(raw.schoolItems) ? raw.schoolItems : starterData.schoolItems,
  };
}

function loadData() {
  try {
    if (typeof window === "undefined") return normalizeData(starterData);
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? normalizeData(JSON.parse(saved)) : normalizeData(starterData);
  } catch {
    return normalizeData(starterData);
  }
}

function saveData(data) {
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  } catch {
    // localStorage może być zablokowany w niektórych przeglądarkach
  }
}

function categoryLabel(category) {
  const map = {
    trening: "Trening",
    kasa: "Kasa",
    sen: "Sen/Regeneracja",
    szkoła: "Szkoła",
  };
  return map[category] || category;
}

function categoryClass(category) {
  const map = {
    trening: "border-emerald-400/30 bg-emerald-400/10 text-emerald-100",
    kasa: "border-lime-400/30 bg-lime-400/10 text-lime-100",
    sen: "border-white/20 bg-white/10 text-white",
    szkoła: "border-sky-400/30 bg-sky-400/10 text-sky-100",
  };
  return map[category] || "border-white/10 bg-white/10 text-white/75";
}

function Card({ children, className = "" }) {
  return (
    <div className={`rounded-3xl border border-white/10 bg-white/[0.055] p-5 shadow-2xl shadow-black/25 backdrop-blur ${className}`}>
      {children}
    </div>
  );
}

function Button({ children, onClick, type = "button", variant = "primary", className = "" }) {
  const variants = {
    primary: "bg-white text-black hover:bg-white/90",
    green: "bg-emerald-400 text-black hover:bg-emerald-300",
    dark: "bg-white/10 text-white hover:bg-white/15",
    danger: "bg-red-500/15 text-red-200 hover:bg-red-500/25",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-2xl px-4 py-2 text-sm font-bold transition ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

function Input(props) {
  return (
    <input
      {...props}
      className={`w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-emerald-300/50 ${props.className || ""}`}
    />
  );
}

function Select(props) {
  return (
    <select
      {...props}
      className={`w-full rounded-2xl border border-white/10 bg-black/70 px-4 py-3 text-sm text-white outline-none focus:border-emerald-300/50 ${props.className || ""}`}
    >
      {props.children}
    </select>
  );
}

function Textarea(props) {
  return (
    <textarea
      {...props}
      className={`w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-emerald-300/50 ${props.className || ""}`}
    />
  );
}

export default function App() {
  const [data, setData] = useState(() => normalizeData(starterData));
  const [hydrated, setHydrated] = useState(false);
  const [tab, setTab] = useState("today");
  const [message, setMessage] = useState("");

  const [taskForm, setTaskForm] = useState({
    title: "",
    category: "kasa",
    minutes: 30,
    priority: "średni",
    date: todayISO(),
  });

  const [bodyForm, setBodyForm] = useState({
    date: todayISO(),
    weight: "",
    note: "",
  });

  const [sleepForm, setSleepForm] = useState({
    date: todayISO(),
    hours: 8,
    quality: "dobry",
    water: true,
    phoneOff: false,
  });

  const [offerForm, setOfferForm] = useState({
    date: todayISO(),
    company: "",
    service: "strona internetowa",
    status: "do wysłania",
  });

  const [earningForm, setEarningForm] = useState({
    date: todayISO(),
    source: "",
    amount: 0,
    note: "",
  });

  const [clothForm, setClothForm] = useState({
    item: "",
    price: 50,
    status: "do wystawienia",
    platform: "Vinted",
  });

  const [schoolForm, setSchoolForm] = useState({
    title: "",
    subject: "matematyka",
    date: todayISO(),
  });

  const [mentorMode, setMentorMode] = useState("plan dnia");
  const [mentorAnswer, setMentorAnswer] = useState("");
  const [mentorLoading, setMentorLoading] = useState(false);

  useEffect(() => {
    setData(loadData());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      saveData(data);
    }
  }, [data, hydrated]);

  const today = todayISO();
  const todayTasks = data.tasks.filter((task) => task.date === today);
  const doneToday = todayTasks.filter((task) => task.done).length;
  const disciplineScore = percent(doneToday, Math.max(1, todayTasks.length));
  const totalMoney = data.earnings.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const offerCount = data.offers.filter((offer) => offer.status !== "do wysłania").length;
  const listedClothes = data.clothes.filter((item) => item.status !== "do wystawienia").length;
  const latestSleep = data.sleepLogs[0];
  const latestWeight = data.bodyLogs.find((log) => log.weight)?.weight || "—";

  const weekStats = useMemo(() => {
    const now = new Date();
    const start = new Date(now);
    const day = now.getDay() === 0 ? 7 : now.getDay();
    start.setDate(now.getDate() - day + 1);
    start.setHours(0, 0, 0, 0);

    const tasksThisWeek = data.tasks.filter((task) => new Date(`${task.date}T12:00:00`) >= start);
    const trainingDone = tasksThisWeek.filter((task) => task.done && task.category === "trening").length;
    const moneyDone = tasksThisWeek.filter((task) => task.done && task.category === "kasa").length;
    const sleepGood = data.sleepLogs.filter((log) => new Date(`${log.date}T12:00:00`) >= start && Number(log.hours) >= Number(data.profile.sleepGoal)).length;

    return { trainingDone, moneyDone, sleepGood };
  }, [data]);

  const achievements = useMemo(
    () => buildAchievements(data, totalMoney, offerCount, listedClothes, weekStats),
    [data, totalMoney, offerCount, listedClothes, weekStats]
  );

  const mentorPrompt = useMemo(
    () => buildChatGptPrompt(data, todayTasks, mentorMode, disciplineScore, totalMoney, offerCount),
    [data, todayTasks, mentorMode, disciplineScore, totalMoney, offerCount]
  );

  function updateData(patch) {
    setData((current) => normalizeData({ ...current, ...patch }));
  }

  function addTodayPlan() {
    const generated = baseTodayTasks(today).map((task) => ({ ...task, id: makeId() }));
    const existingTitles = new Set(data.tasks.filter((task) => task.date === today).map((task) => task.title));
    const fresh = generated.filter((task) => !existingTitles.has(task.title));

    updateData({ tasks: [...fresh, ...data.tasks] });
    setMessage(fresh.length ? "Plan dnia został dodany." : "Plan dnia już jest dodany.");
  }

  function addTask(event) {
    event.preventDefault();
    if (!taskForm.title.trim()) return;

    const task = {
      id: makeId(),
      ...taskForm,
      title: taskForm.title.trim(),
      minutes: Number(taskForm.minutes),
      done: false,
    };

    updateData({ tasks: [task, ...data.tasks] });
    setTaskForm({
      title: "",
      category: taskForm.category,
      minutes: 30,
      priority: "średni",
      date: todayISO(),
    });
  }

  function toggleTask(id) {
    updateData({
      tasks: data.tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    });
  }

  function deleteTask(id) {
    updateData({
      tasks: data.tasks.filter((task) => task.id !== id),
    });
  }

  function addBodyLog(event) {
    event.preventDefault();

    updateData({
      bodyLogs: [{ id: makeId(), ...bodyForm }, ...data.bodyLogs],
    });

    setBodyForm({
      date: todayISO(),
      weight: "",
      note: "",
    });
  }

  function addSleepLog(event) {
    event.preventDefault();

    updateData({
      sleepLogs: [{ id: makeId(), ...sleepForm, hours: Number(sleepForm.hours) }, ...data.sleepLogs],
    });

    setSleepForm({
      date: todayISO(),
      hours: 8,
      quality: "dobry",
      water: true,
      phoneOff: false,
    });
  }

  function addOffer(event) {
    event.preventDefault();
    if (!offerForm.company.trim()) return;

    updateData({
      offers: [{ id: makeId(), ...offerForm, company: offerForm.company.trim() }, ...data.offers],
    });

    setOfferForm({
      date: todayISO(),
      company: "",
      service: offerForm.service,
      status: "do wysłania",
    });
  }

  function addEarning(event) {
    event.preventDefault();
    if (!earningForm.source.trim()) return;

    updateData({
      earnings: [
        {
          id: makeId(),
          ...earningForm,
          amount: Number(earningForm.amount),
          source: earningForm.source.trim(),
        },
        ...data.earnings,
      ],
    });

    setEarningForm({
      date: todayISO(),
      source: "",
      amount: 0,
      note: "",
    });
  }

  function addCloth(event) {
    event.preventDefault();
    if (!clothForm.item.trim()) return;

    updateData({
      clothes: [
        {
          id: makeId(),
          ...clothForm,
          item: clothForm.item.trim(),
          price: Number(clothForm.price),
        },
        ...data.clothes,
      ],
    });

    setClothForm({
      item: "",
      price: 50,
      status: "do wystawienia",
      platform: "Vinted",
    });
  }

  function addSchoolItem(event) {
    event.preventDefault();
    if (!schoolForm.title.trim()) return;

    updateData({
      schoolItems: [
        {
          id: makeId(),
          ...schoolForm,
          title: schoolForm.title.trim(),
          done: false,
        },
        ...data.schoolItems,
      ],
    });

    setSchoolForm({
      title: "",
      subject: schoolForm.subject,
      date: todayISO(),
    });
  }

  function toggleSchoolItem(id) {
    updateData({
      schoolItems: data.schoolItems.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    });
  }

  function updateOffer(id, status) {
    updateData({
      offers: data.offers.map((offer) => (offer.id === id ? { ...offer, status } : offer)),
    });
  }

  function updateCloth(id, status) {
    updateData({
      clothes: data.clothes.map((item) => (item.id === id ? { ...item, status } : item)),
    });
  }

  function updateBench(field, value) {
    updateData({
      benchRecord: {
        ...data.benchRecord,
        [field]: value,
      },
    });
  }

  function copyPrompt() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(mentorPrompt);
      setMessage("Prompt do ChatGPT został skopiowany.");
    } else {
      setMessage("Skopiuj prompt ręcznie z pola tekstowego.");
    }
  }

  async function askChatGpt() {
    const endpoint = data.profile.chatGptEndpoint || "/api/mentor";
    setMentorLoading(true);
    setMentorAnswer("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: mentorPrompt,
          mode: mentorMode,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || result.details || "Błąd połączenia z API");
      }

      const answer = result.answer || result.output_text || result.text || result.message || "API odpowiedziało, ale nie zwróciło tekstu.";
      setMentorAnswer(answer);
    } catch (error) {
      const details = error instanceof Error ? error.message : "nieznany błąd";
      setMentorAnswer("Nie udało się połączyć z ChatGPT API. Sprawdź backend /api/mentor i klucz OPENAI_API_KEY. Szczegóły: " + details);
    } finally {
      setMentorLoading(false);
    }
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "grindmode-krzysiu-backup.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  function importJson(file) {
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        setData(normalizeData(parsed));
        setMessage("Dane zostały wczytane.");
      } catch {
        setMessage("Nie udało się wczytać pliku JSON.");
      }
    };

    reader.readAsText(file);
  }

  function resetApp() {
    setData(normalizeData(starterData));
    setMessage("Aplikacja została zresetowana.");
  }

  const tabs = [
    { id: "today", label: "Dzisiaj" },
    { id: "training", label: "Trening" },
    { id: "body", label: "Sylwetka i sen" },
    { id: "money", label: "Kasa" },
    { id: "school", label: "Szkoła" },
    { id: "mentor", label: "ChatGPT" },
    { id: "settings", label: "Dane" },
  ];

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black px-4 text-white">
        <div className="rounded-3xl border border-white/10 bg-white/[0.055] p-8 text-center shadow-2xl shadow-black/40">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-emerald-400 border-t-transparent" />
          <h1 className="text-3xl font-black">GrindMode OS</h1>
          <p className="mt-2 text-sm text-white/55">Ładowanie Twoich danych...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute right-0 top-20 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-lime-500/10 blur-3xl" />
      </div>

      <main className="relative mx-auto max-w-7xl px-4 py-6 pb-28 sm:px-6 lg:px-8 md:pb-6">
        <Hero
          data={data}
          disciplineScore={disciplineScore}
          totalMoney={totalMoney}
          latestWeight={latestWeight}
          latestSleep={latestSleep}
        />

        <nav className="my-6 hidden grid-cols-2 gap-2 rounded-3xl border border-white/10 bg-white/[0.04] p-2 md:grid md:grid-cols-7">
          {tabs.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`rounded-2xl px-3 py-3 text-sm font-bold transition ${
                tab === item.id ? "bg-white text-black" : "text-white/65 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <nav className="fixed inset-x-3 bottom-3 z-50 flex gap-2 overflow-x-auto rounded-3xl border border-white/10 bg-black/90 p-2 shadow-2xl shadow-black/50 backdrop-blur md:hidden">
          {tabs.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`flex-none rounded-2xl px-4 py-3 text-xs font-black transition ${
                tab === item.id ? "bg-white text-black" : "bg-white/10 text-white/70"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {message && (
          <div className="mb-5 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-100">
            {message}
          </div>
        )}

        {tab === "today" && (
          <Today
            data={data}
            todayTasks={todayTasks}
            disciplineScore={disciplineScore}
            totalMoney={totalMoney}
            offerCount={offerCount}
            addTodayPlan={addTodayPlan}
            taskForm={taskForm}
            setTaskForm={setTaskForm}
            addTask={addTask}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
            achievements={achievements}
          />
        )}

        {tab === "training" && (
          <Training
            data={data}
            weekStats={weekStats}
            updateBench={updateBench}
          />
        )}

        {tab === "body" && (
          <BodyAndSleep
            data={data}
            bodyForm={bodyForm}
            setBodyForm={setBodyForm}
            sleepForm={sleepForm}
            setSleepForm={setSleepForm}
            addBodyLog={addBodyLog}
            addSleepLog={addSleepLog}
          />
        )}

        {tab === "money" && (
          <Money
            data={data}
            totalMoney={totalMoney}
            offerCount={offerCount}
            offerForm={offerForm}
            setOfferForm={setOfferForm}
            addOffer={addOffer}
            earningForm={earningForm}
            setEarningForm={setEarningForm}
            addEarning={addEarning}
            clothForm={clothForm}
            setClothForm={setClothForm}
            addCloth={addCloth}
            updateOffer={updateOffer}
            updateCloth={updateCloth}
          />
        )}

        {tab === "school" && (
          <School
            data={data}
            schoolForm={schoolForm}
            setSchoolForm={setSchoolForm}
            addSchoolItem={addSchoolItem}
            toggleSchoolItem={toggleSchoolItem}
          />
        )}

        {tab === "mentor" && (
          <Mentor
            data={data}
            updateData={updateData}
            mentorMode={mentorMode}
            setMentorMode={setMentorMode}
            mentorPrompt={mentorPrompt}
            copyPrompt={copyPrompt}
            askChatGpt={askChatGpt}
            mentorAnswer={mentorAnswer}
            mentorLoading={mentorLoading}
          />
        )}

        {tab === "settings" && (
          <Settings
            data={data}
            updateData={updateData}
            exportJson={exportJson}
            importJson={importJson}
            resetApp={resetApp}
          />
        )}
      </main>
    </div>
  );
}

function Hero({ data, disciplineScore, totalMoney, latestWeight, latestSleep }) {
  return (
    <section className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
      <Card className="p-7 sm:p-8">
        <div className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-100">
          GRINDMODE OS · piłka · siłownia · kasa · sen
        </div>

        <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">Siema, {data.profile.name}</h1>

        <p className="mt-3 max-w-3xl text-lg text-white/65">
          Prosty system do organizacji: forma, siła, sen, lokalne zarabianie w okolicach Nysy i szkoła tylko wtedy, gdy trzeba.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-4">
          <MiniStat label="Dyscyplina dziś" value={`${disciplineScore}/100`} />
          <MiniStat label="Cel kasy" value={`${totalMoney}/${data.profile.moneyGoal} zł`} />
          <MiniStat label="Waga" value={`${latestWeight} kg`} />
          <MiniStat label="Ostatni sen" value={`${latestSleep?.hours || "—"} h`} />
        </div>
      </Card>

      <Card>
        <p className="text-sm text-white/45">Profil</p>
        <h2 className="mt-1 text-2xl font-black">{data.profile.sport}</h2>
        <p className="mt-2 text-sm text-white/60">{data.profile.school}</p>

        <div className="mt-5 space-y-3 text-sm text-white/70">
          <div className="rounded-2xl bg-white/10 p-3">Priorytety: {data.profile.mainFocus}</div>
          <div className="rounded-2xl bg-white/10 p-3">Styl: ciemny, sportowy, luksusowy, przejrzysty</div>
        </div>
      </Card>
    </section>
  );
}

function Today({
  data,
  todayTasks,
  disciplineScore,
  totalMoney,
  offerCount,
  addTodayPlan,
  taskForm,
  setTaskForm,
  addTask,
  toggleTask,
  deleteTask,
  achievements,
}) {
  const topThree = [...todayTasks]
    .filter((task) => !task.done)
    .sort((a, b) => priorityValue(b.priority) - priorityValue(a.priority))
    .slice(0, 3);

  const unlocked = achievements.filter((item) => item.done).length;

  return (
    <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-5">
        <div className="grid gap-4 md:grid-cols-4">
          <Metric title="Dyscyplina" value={`${disciplineScore}/100`} sub="dzisiejsze zadania" />
          <Metric title="Kasa" value={`${totalMoney} zł`} sub={`cel: ${data.profile.moneyGoal} zł`} />
          <Metric title="Oferty" value={offerCount} sub="wysłane / aktywne" />
          <Metric title="Osiągnięcia" value={`${unlocked}/${achievements.length}`} sub="odblokowane" />
        </div>

        <Card>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black">Top 3 na dziś</h2>
              <p className="text-sm text-white/55">Najważniejsze rzeczy pod sen, kasę i dyscyplinę.</p>
            </div>

            <Button variant="green" onClick={addTodayPlan}>Dodaj plan dnia</Button>
          </div>

          <div className="space-y-3">
            {topThree.length === 0 ? (
              <Empty text="Na dziś nie ma już nic pilnego. Możesz dodać plan dnia albo odpocząć bez wyrzutów." />
            ) : (
              topThree.map((task) => (
                <TaskRow key={task.id} task={task} toggleTask={toggleTask} deleteTask={deleteTask} />
              ))
            )}
          </div>
        </Card>

        <Card>
          <h2 className="text-2xl font-black">Wszystkie zadania na dziś</h2>

          <div className="mt-4 space-y-3">
            {todayTasks.length === 0 ? (
              <Empty text="Brak zadań. Kliknij „Dodaj plan dnia”." />
            ) : (
              todayTasks.map((task) => (
                <TaskRow key={task.id} task={task} toggleTask={toggleTask} deleteTask={deleteTask} />
              ))
            )}
          </div>
        </Card>
      </div>

      <div className="space-y-5">
        <Card>
          <h2 className="text-2xl font-black">Dodaj szybkie zadanie</h2>

          <form onSubmit={addTask} className="mt-5 space-y-3">
            <Input
              placeholder="np. Wystawić 2 bluzy, napisać do restauracji..."
              value={taskForm.title}
              onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
            />

            <div className="grid grid-cols-2 gap-3">
              <Select
                value={taskForm.category}
                onChange={(e) => setTaskForm({ ...taskForm, category: e.target.value })}
              >
                <option value="kasa">Kasa</option>
                <option value="trening">Trening</option>
                <option value="sen">Sen/Regeneracja</option>
                <option value="szkoła">Szkoła</option>
              </Select>

              <Select
                value={taskForm.priority}
                onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}
              >
                <option value="wysoki">Wysoki</option>
                <option value="średni">Średni</option>
                <option value="niski">Niski</option>
              </Select>

              <Input
                type="number"
                min="5"
                value={taskForm.minutes}
                onChange={(e) => setTaskForm({ ...taskForm, minutes: e.target.value })}
              />

              <Input
                type="date"
                value={taskForm.date}
                onChange={(e) => setTaskForm({ ...taskForm, date: e.target.value })}
              />
            </div>

            <Button type="submit" className="w-full">Dodaj zadanie</Button>
          </form>
        </Card>

        <Card>
          <h2 className="text-2xl font-black">Osiągnięcia</h2>

          <div className="mt-4 space-y-3">
            {achievements.map((item) => (
              <div
                key={item.title}
                className={`rounded-2xl border p-4 text-sm ${
                  item.done
                    ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-50"
                    : "border-white/10 bg-white/10 text-white/55"
                }`}
              >
                <div className="font-black">{item.done ? "✅ " : "🔒 "}{item.title}</div>
                <div className="mt-1">{item.text}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Training({ data, weekStats, updateBench }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-5">
        <Card>
          <h2 className="text-2xl font-black">Twój tydzień treningowy</h2>

          <div className="mt-5 space-y-3">
            <ScheduleItem day="Poniedziałek" title="Siłownia PUSH" text={data.gymPlan.poniedziałek} />
            <ScheduleItem day="Wtorek" title="Piłka nożna" text={data.footballPlan.wtorek} />
            <ScheduleItem day="Środa" title="Siłownia FULL BODY / PULL" text={data.gymPlan.środa} />
            <ScheduleItem day="Czwartek" title="Piłka nożna" text={data.footballPlan.czwartek} />
            <ScheduleItem day="Sobota" title="Mecz" text={data.footballPlan.sobota} />
            <ScheduleItem day="Niedziela" title="Mecz / regeneracja" text={data.footballPlan.niedziela} />
          </div>
        </Card>
      </div>

      <div className="space-y-5">
        <Card>
          <h2 className="text-2xl font-black">Wyciskanie na ławce</h2>
          <p className="mt-1 text-sm text-white/55">Śledzisz tylko główny rekord, bez liczenia całego treningu.</p>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <label className="space-y-2 text-sm text-white/60">
              Aktualny wynik kg
              <Input
                value={data.benchRecord.current}
                onChange={(e) => updateBench("current", e.target.value)}
                placeholder="np. 60"
              />
            </label>

            <label className="space-y-2 text-sm text-white/60">
              Cel kg
              <Input
                value={data.benchRecord.target}
                onChange={(e) => updateBench("target", e.target.value)}
                placeholder="np. 80"
              />
            </label>
          </div>

          <Textarea
            className="mt-3"
            rows={3}
            value={data.benchRecord.note}
            onChange={(e) => updateBench("note", e.target.value)}
          />
        </Card>

        <Card>
          <h2 className="text-2xl font-black">Statystyka tygodnia</h2>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <ProgressBox label="Treningi" value={percent(weekStats.trainingDone, 4)} detail={`${weekStats.trainingDone}/4 aktywności`} />
            <ProgressBox label="Sen 8h" value={percent(weekStats.sleepGood, 7)} detail={`${weekStats.sleepGood}/7 dni`} />
            <ProgressBox label="Kasa" value={percent(weekStats.moneyDone, 5)} detail={`${weekStats.moneyDone}/5 akcji`} />
          </div>
        </Card>
      </div>
    </div>
  );
}

function BodyAndSleep({
  data,
  bodyForm,
  setBodyForm,
  sleepForm,
  setSleepForm,
  addBodyLog,
  addSleepLog,
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card>
        <h2 className="text-2xl font-black">Sylwetka</h2>
        <p className="mt-1 text-sm text-white/55">Śledź wagę i krótką notatkę. Bez obsesji.</p>

        <form onSubmit={addBodyLog} className="mt-5 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Input
              type="date"
              value={bodyForm.date}
              onChange={(e) => setBodyForm({ ...bodyForm, date: e.target.value })}
            />

            <Input
              type="number"
              step="0.1"
              placeholder="waga kg"
              value={bodyForm.weight}
              onChange={(e) => setBodyForm({ ...bodyForm, weight: e.target.value })}
            />
          </div>

          <Input
            placeholder="notatka, np. lepsza pompa, energia"
            value={bodyForm.note}
            onChange={(e) => setBodyForm({ ...bodyForm, note: e.target.value })}
          />

          <Button type="submit" variant="green" className="w-full">Zapisz sylwetkę</Button>
        </form>

        <History
          items={data.bodyLogs}
          render={(item) => (
            <div>
              <strong>{item.date}</strong> · {item.weight || "—"} kg{" "}
              <span className="text-white/45">{item.note}</span>
            </div>
          )}
        />
      </Card>

      <Card>
        <h2 className="text-2xl font-black">Sen i regeneracja</h2>
        <p className="mt-1 text-sm text-white/55">To jest jeden z głównych priorytetów aplikacji.</p>

        <form onSubmit={addSleepLog} className="mt-5 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Input
              type="date"
              value={sleepForm.date}
              onChange={(e) => setSleepForm({ ...sleepForm, date: e.target.value })}
            />

            <Input
              type="number"
              step="0.5"
              min="0"
              value={sleepForm.hours}
              onChange={(e) => setSleepForm({ ...sleepForm, hours: e.target.value })}
            />
          </div>

          <Select
            value={sleepForm.quality}
            onChange={(e) => setSleepForm({ ...sleepForm, quality: e.target.value })}
          >
            <option value="słaby">Słaby</option>
            <option value="średni">Średni</option>
            <option value="dobry">Dobry</option>
            <option value="bardzo dobry">Bardzo dobry</option>
          </Select>

          <div className="grid gap-3 md:grid-cols-2">
            <label className="rounded-2xl bg-white/10 p-3 text-sm">
              <input
                type="checkbox"
                checked={sleepForm.water}
                onChange={(e) => setSleepForm({ ...sleepForm, water: e.target.checked })}
              />
              <span className="ml-2">Nawodnienie ogarnięte</span>
            </label>

            <label className="rounded-2xl bg-white/10 p-3 text-sm">
              <input
                type="checkbox"
                checked={sleepForm.phoneOff}
                onChange={(e) => setSleepForm({ ...sleepForm, phoneOff: e.target.checked })}
              />
              <span className="ml-2">Telefon odłożony wcześniej</span>
            </label>
          </div>

          <Button type="submit" variant="green" className="w-full">Zapisz sen</Button>
        </form>

        <History
          items={data.sleepLogs}
          render={(item) => (
            <div>
              <strong>{item.date}</strong> · {item.hours} h · {item.quality}{" "}
              <span className="text-white/45">
                {item.water ? "· woda" : ""} {item.phoneOff ? "· bez telefonu" : ""}
              </span>
            </div>
          )}
        />
      </Card>
    </div>
  );
}

function Money({
  data,
  totalMoney,
  offerCount,
  offerForm,
  setOfferForm,
  addOffer,
  earningForm,
  setEarningForm,
  addEarning,
  clothForm,
  setClothForm,
  addCloth,
  updateOffer,
  updateCloth,
}) {
  const moneyProgress = percent(totalMoney, data.profile.moneyGoal);

  return (
    <div className="space-y-5">
      <div className="grid gap-5 md:grid-cols-4">
        <Metric title="Cel miesięczny" value={`${totalMoney} zł`} sub={`${moneyProgress}% z ${data.profile.moneyGoal} zł`} />
        <Metric title="Oferty" value={offerCount} sub="wysłane/aktywne" />
        <Metric title="Ciuchy" value={data.clothes.length} sub="w trackerze" />
        <Metric title="Czas dziennie" value="30–60 min" sub="realny limit" />
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card>
          <h2 className="text-2xl font-black">Oferta lokalna</h2>
          <p className="mt-1 text-sm text-white/55">Okolice Nysy: strony wizytówki, landing page, proste strony.</p>

          <form onSubmit={addOffer} className="mt-5 space-y-3">
            <Input
              placeholder="firma, np. barber, restauracja, mechanik"
              value={offerForm.company}
              onChange={(e) => setOfferForm({ ...offerForm, company: e.target.value })}
            />

            <Select
              value={offerForm.service}
              onChange={(e) => setOfferForm({ ...offerForm, service: e.target.value })}
            >
              <option value="strona internetowa">Strona internetowa</option>
              <option value="wizytówka Google/profil">Wizytówka/profil</option>
              <option value="landing page">Landing page</option>
            </Select>

            <Select
              value={offerForm.status}
              onChange={(e) => setOfferForm({ ...offerForm, status: e.target.value })}
            >
              <option value="do wysłania">Do wysłania</option>
              <option value="wysłane">Wysłane</option>
              <option value="odpisali">Odpisali</option>
              <option value="klient">Klient</option>
            </Select>

            <Button type="submit" variant="green" className="w-full">Dodaj firmę</Button>
          </form>
        </Card>

        <Card>
          <h2 className="text-2xl font-black">Sprzedaż ciuchów</h2>

          <form onSubmit={addCloth} className="mt-5 space-y-3">
            <Input
              placeholder="np. bluza Nike, buty, kurtka"
              value={clothForm.item}
              onChange={(e) => setClothForm({ ...clothForm, item: e.target.value })}
            />

            <div className="grid grid-cols-2 gap-3">
              <Input
                type="number"
                min="0"
                value={clothForm.price}
                onChange={(e) => setClothForm({ ...clothForm, price: e.target.value })}
              />

              <Input
                value={clothForm.platform}
                onChange={(e) => setClothForm({ ...clothForm, platform: e.target.value })}
              />
            </div>

            <Select
              value={clothForm.status}
              onChange={(e) => setClothForm({ ...clothForm, status: e.target.value })}
            >
              <option value="do wystawienia">Do wystawienia</option>
              <option value="wystawione">Wystawione</option>
              <option value="sprzedane">Sprzedane</option>
            </Select>

            <Button type="submit" variant="green" className="w-full">Dodaj ciuch</Button>
          </form>
        </Card>

        <Card>
          <h2 className="text-2xl font-black">Dodaj zarobek</h2>

          <form onSubmit={addEarning} className="mt-5 space-y-3">
            <Input
              type="date"
              value={earningForm.date}
              onChange={(e) => setEarningForm({ ...earningForm, date: e.target.value })}
            />

            <Input
              placeholder="źródło, np. strona, ciuch"
              value={earningForm.source}
              onChange={(e) => setEarningForm({ ...earningForm, source: e.target.value })}
            />

            <Input
              type="number"
              min="0"
              value={earningForm.amount}
              onChange={(e) => setEarningForm({ ...earningForm, amount: e.target.value })}
            />

            <Input
              placeholder="notatka"
              value={earningForm.note}
              onChange={(e) => setEarningForm({ ...earningForm, note: e.target.value })}
            />

            <Button type="submit" className="w-full">Zapisz zarobek</Button>
          </form>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <h2 className="text-2xl font-black">Firmy i statusy</h2>

          <div className="mt-4 space-y-3">
            {data.offers.map((offer) => (
              <div key={offer.id} className="rounded-2xl bg-white/10 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-black">{offer.company}</p>
                    <p className="text-sm text-white/50">{offer.service} · {offer.date}</p>
                  </div>

                  <Select
                    className="max-w-44"
                    value={offer.status}
                    onChange={(e) => updateOffer(offer.id, e.target.value)}
                  >
                    <option value="do wysłania">Do wysłania</option>
                    <option value="wysłane">Wysłane</option>
                    <option value="odpisali">Odpisali</option>
                    <option value="klient">Klient</option>
                  </Select>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-2xl font-black">Ciuchy</h2>

          <div className="mt-4 space-y-3">
            {data.clothes.map((item) => (
              <div key={item.id} className="rounded-2xl bg-white/10 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-black">{item.item}</p>
                    <p className="text-sm text-white/50">{item.price} zł · {item.platform}</p>
                  </div>

                  <Select
                    className="max-w-44"
                    value={item.status}
                    onChange={(e) => updateCloth(item.id, e.target.value)}
                  >
                    <option value="do wystawienia">Do wystawienia</option>
                    <option value="wystawione">Wystawione</option>
                    <option value="sprzedane">Sprzedane</option>
                  </Select>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function School({
  data,
  schoolForm,
  setSchoolForm,
  addSchoolItem,
  toggleSchoolItem,
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-[0.75fr_1.25fr]">
      <Card>
        <h2 className="text-2xl font-black">Szkoła — lekko, bez przesady</h2>
        <p className="mt-1 text-sm text-white/55">Tylko ważne rzeczy: matematyka, przedmioty zawodowe, sprawdziany i zaległości.</p>

        <form onSubmit={addSchoolItem} className="mt-5 space-y-3">
          <Input
            placeholder="np. sprawdzian z matematyki, projekt z programowania"
            value={schoolForm.title}
            onChange={(e) => setSchoolForm({ ...schoolForm, title: e.target.value })}
          />

          <div className="grid grid-cols-2 gap-3">
            <Select
              value={schoolForm.subject}
              onChange={(e) => setSchoolForm({ ...schoolForm, subject: e.target.value })}
            >
              <option value="matematyka">Matematyka</option>
              <option value="programowanie">Przedmioty zawodowe</option>
              <option value="inne">Inne</option>
            </Select>

            <Input
              type="date"
              value={schoolForm.date}
              onChange={(e) => setSchoolForm({ ...schoolForm, date: e.target.value })}
            />
          </div>

          <Button type="submit" variant="green" className="w-full">Dodaj szkolną rzecz</Button>
        </form>
      </Card>

      <Card>
        <h2 className="text-2xl font-black">Lista szkolna</h2>

        <div className="mt-4 space-y-3">
          {data.schoolItems.map((item) => (
            <div key={item.id} className={`rounded-2xl p-4 ${item.done ? "bg-emerald-400/10" : "bg-white/10"}`}>
              <button onClick={() => toggleSchoolItem(item.id)} className="text-left">
                <p className={`font-black ${item.done ? "line-through text-white/45" : "text-white"}`}>
                  {item.done ? "✅" : "⭕"} {item.title}
                </p>
                <p className="mt-1 text-sm text-white/50">{item.subject} · {item.date}</p>
              </button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Mentor({
  data,
  updateData,
  mentorMode,
  setMentorMode,
  mentorPrompt,
  copyPrompt,
  askChatGpt,
  mentorAnswer,
  mentorLoading,
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
      <Card>
        <h2 className="text-2xl font-black">ChatGPT Mentor</h2>

        <p className="mt-2 text-sm text-white/60">
          Możesz kliknąć „Zapytaj ChatGPT”, jeśli masz backend API. Klucza OpenAI nie wpisuj bezpośrednio w aplikacji frontendowej.
        </p>

        <div className="mt-5 space-y-3">
          <label className="space-y-2 text-sm text-white/60">
            Tryb mentora
            <Select value={mentorMode} onChange={(e) => setMentorMode(e.target.value)}>
              <option value="plan dnia">Plan dnia</option>
              <option value="kasa">Kasa i lokalne firmy</option>
              <option value="sen">Sen i dyscyplina</option>
              <option value="trening">Trening i regeneracja</option>
              <option value="szkoła">Szkoła przed sprawdzianem</option>
            </Select>
          </label>

          <label className="space-y-2 text-sm text-white/60">
            Endpoint backendu API
            <Input
              value={data.profile.chatGptEndpoint || "/api/mentor"}
              onChange={(e) =>
                updateData({
                  profile: {
                    ...data.profile,
                    chatGptEndpoint: e.target.value,
                  },
                })
              }
              placeholder="/api/mentor"
            />
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <Button variant="green" onClick={askChatGpt} className="w-full">
              {mentorLoading ? "Łączenie..." : "Zapytaj ChatGPT"}
            </Button>

            <Button variant="dark" onClick={copyPrompt} className="w-full">
              Skopiuj prompt
            </Button>
          </div>
        </div>

        {mentorAnswer && (
          <div className="mt-5 whitespace-pre-wrap rounded-3xl border border-emerald-400/25 bg-emerald-400/10 p-4 text-sm leading-6 text-emerald-50">
            {mentorAnswer}
          </div>
        )}
      </Card>

      <Card>
        <h2 className="text-2xl font-black">Prompt wysyłany do API</h2>
        <Textarea rows={18} value={mentorPrompt} readOnly />
      </Card>
    </div>
  );
}

function Settings({
  data,
  updateData,
  exportJson,
  importJson,
  resetApp,
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card>
        <h2 className="text-2xl font-black">Ustawienia profilu</h2>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <label className="space-y-2 text-sm text-white/60">
            Imię
            <Input
              value={data.profile.name}
              onChange={(e) =>
                updateData({
                  profile: {
                    ...data.profile,
                    name: e.target.value,
                  },
                })
              }
            />
          </label>

          <label className="space-y-2 text-sm text-white/60">
            Sport
            <Input
              value={data.profile.sport}
              onChange={(e) =>
                updateData({
                  profile: {
                    ...data.profile,
                    sport: e.target.value,
                  },
                })
              }
            />
          </label>

          <label className="space-y-2 text-sm text-white/60">
            Cel pieniędzy
            <Input
              type="number"
              value={data.profile.moneyGoal}
              onChange={(e) =>
                updateData({
                  profile: {
                    ...data.profile,
                    moneyGoal: Number(e.target.value),
                  },
                })
              }
            />
          </label>

          <label className="space-y-2 text-sm text-white/60">
            Cel snu
            <Input
              type="number"
              step="0.5"
              value={data.profile.sleepGoal}
              onChange={(e) =>
                updateData({
                  profile: {
                    ...data.profile,
                    sleepGoal: Number(e.target.value),
                  },
                })
              }
            />
          </label>
        </div>
      </Card>

      <Card>
        <h2 className="text-2xl font-black">Backup</h2>
        <p className="mt-2 text-sm text-white/55">Dane zapisują się w tej przeglądarce. Zrób eksport, jeśli nie chcesz ich stracić.</p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Button onClick={exportJson}>Eksportuj JSON</Button>

          <label className="inline-flex cursor-pointer items-center justify-center rounded-2xl bg-white/10 px-4 py-2 text-sm font-bold text-white transition hover:bg-white/15">
            Importuj JSON
            <input
              className="hidden"
              type="file"
              accept="application/json"
              onChange={(e) => importJson(e.target.files?.[0])}
            />
          </label>

          <Button variant="danger" onClick={resetApp}>Reset</Button>
        </div>
      </Card>
    </div>
  );
}

function TaskRow({ task, toggleTask, deleteTask }) {
  return (
    <div className={`rounded-3xl border p-4 ${task.done ? "border-emerald-400/30 bg-emerald-400/10" : "border-white/10 bg-white/10"}`}>
      <div className="flex items-start gap-3">
        <button onClick={() => toggleTask(task.id)} className="mt-1 text-xl">
          {task.done ? "✅" : "⭕"}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap gap-2">
            <span className={`rounded-full border px-3 py-1 text-xs font-bold ${categoryClass(task.category)}`}>
              {categoryLabel(task.category)}
            </span>

            <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/65">
              {task.priority}
            </span>

            <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/65">
              {task.minutes} min
            </span>
          </div>

          <h3 className={`mt-2 font-black ${task.done ? "line-through text-white/45" : "text-white"}`}>
            {task.title}
          </h3>
        </div>

        <button
          onClick={() => deleteTask(task.id)}
          className="rounded-2xl p-2 text-white/35 transition hover:bg-red-500/20 hover:text-red-200"
        >
          🗑
        </button>
      </div>
    </div>
  );
}

function Metric({ title, value, sub }) {
  return (
    <Card>
      <p className="text-sm text-white/50">{title}</p>
      <div className="mt-1 text-3xl font-black">{value}</div>
      <p className="mt-1 text-xs text-white/40">{sub}</p>
    </Card>
  );
}

function MiniStat({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
      <p className="text-sm text-white/50">{label}</p>
      <div className="mt-1 text-xl font-black">{value}</div>
    </div>
  );
}

function ProgressBox({ label, value, detail }) {
  return (
    <div className="rounded-3xl bg-white/10 p-5">
      <div className="text-3xl font-black">{value}%</div>
      <p className="mt-1 text-sm font-bold">{label}</p>
      <p className="mt-1 text-xs text-white/45">{detail}</p>

      <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-white"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

function ScheduleItem({ day, title, text }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-black">{day}</p>
        <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-100">
          {title}
        </span>
      </div>

      <p className="mt-2 text-sm text-white/65">{text}</p>
    </div>
  );
}

function History({ items, render }) {
  return (
    <div className="mt-5 space-y-3">
      {items.map((item) => (
        <div key={item.id} className="rounded-2xl bg-white/10 p-4 text-sm text-white/75">
          {render(item)}
        </div>
      ))}
    </div>
  );
}

function Empty({ text }) {
  return (
    <div className="rounded-3xl border border-dashed border-white/15 p-8 text-center text-sm text-white/45">
      {text}
    </div>
  );
}

function buildAchievements(data, totalMoney, offerCount, listedClothes, weekStats) {
  return [
    {
      title: "Pierwsza oferta",
      text: "Dodaj lub wyślij pierwszą ofertę do lokalnej firmy.",
      done: data.offers.length > 0,
    },
    {
      title: "10 firm na liście",
      text: "Zbuduj bazę 10 lokalnych firm z okolic Nysy.",
      done: data.offers.length >= 10,
    },
    {
      title: "Pierwsze 100 zł",
      text: "Zarób pierwsze 100 zł z ciuchów albo usługi.",
      done: totalMoney >= 100,
    },
    {
      title: "Cel 2000 zł",
      text: "Dobij miesięczny cel pieniędzy.",
      done: totalMoney >= data.profile.moneyGoal,
    },
    {
      title: "Ciuch wystawiony",
      text: "Wystaw pierwszy ciuch na sprzedaż.",
      done: listedClothes >= 1,
    },
    {
      title: "Sen zawodnika",
      text: "Zrób przynajmniej 3 dni snu po 8 godzin w tygodniu.",
      done: weekStats.sleepGood >= 3,
    },
    {
      title: "Ławka zapisana",
      text: "Uzupełnij wynik albo cel w wyciskaniu na ławce.",
      done: Boolean(data.benchRecord.current || data.benchRecord.target),
    },
    {
      title: "Sylwetka pod kontrolą",
      text: "Dodaj pierwszy wpis wagi/sylwetki.",
      done: data.bodyLogs.some((log) => log.weight),
    },
  ];
}

function buildChatGptPrompt(data, todayTasks, mentorMode, disciplineScore, totalMoney, offerCount) {
  const taskLines = todayTasks.length
    ? todayTasks.map((task) => {
        const status = task.done ? "[zrobione]" : "[do zrobienia]";
        return "- " + status + " " + task.title + " (" + task.category + ", " + task.minutes + " min)";
      })
    : ["Brak zadań na dziś."];

  const lines = [
    "Jesteś moim mentorem od organizacji, sportu, snu i zarabiania. Mów konkretnie, motywacyjnie i bez lania wody.",
    "",
    "Mój profil:",
    "- Imię: " + data.profile.name,
    "- Wiek: 16 lat",
    "- Szkoła: " + data.profile.school,
    "- Sport: piłka nożna",
    "- Trening piłki: 2 razy w tygodniu + mecze w weekend",
    "- Siłownia: poniedziałek push, środa full body albo pull",
    "- Cele treningowe: sylwetka i siła",
    "- Główny rekord: wyciskanie na ławce",
    "- Kasa: chcę zarobić " + data.profile.moneyGoal + " zł miesięcznie",
    "- Sposoby zarabiania: strony internetowe dla lokalnych firm z okolic Nysy i sprzedaż ciuchów",
    "- Czas na zarabianie: 30 do 60 minut dziennie",
    "- Priorytety: organizacja, sen, pieniądze i dyscyplina",
    "",
    "Aktualne dane:",
    "- Dyscyplina dziś: " + disciplineScore + "/100",
    "- Zarobione: " + totalMoney + " zł",
    "- Liczba aktywnych albo wysłanych ofert: " + offerCount,
    "- Wyciskanie na ławce: aktualnie " + (data.benchRecord.current || "brak danych") + " kg, cel " + (data.benchRecord.target || "brak danych") + " kg",
    "",
    "Zadania na dziś:",
  ];

  const output = lines.concat(taskLines).concat([
    "",
    "Tryb odpowiedzi: " + mentorMode + ".",
    "Daj mi krótką odpowiedź:",
    "1. Co mam zrobić jako pierwsze.",
    "2. Co zrobić pod kasę dzisiaj.",
    "3. Co zrobić pod sen albo regenerację.",
    "4. Jedno zdanie motywacyjne, mocne ale realistyczne.",
  ]);

  return output.join(String.fromCharCode(10));
}