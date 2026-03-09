"use client";

import { useState, useCallback } from "react";
import StarsBackground from "@/components/StarsBackground";
import { questions, categories, getRandomQuestion } from "@/data/questions";
import type { Question } from "@/data/questions";

type Screen = "home" | "setup" | "select" | "game" | "done";

const QUESTION_OPTIONS = [5, 10, 15, 20];

export default function Home() {
  const [screen, setScreen] = useState<Screen>("home");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [totalPerRound, setTotalPerRound] = useState(10);
  const [pendingCategory, setPendingCategory] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [usedIds, setUsedIds] = useState<number[]>([]);
  const [lastCategories, setLastCategories] = useState<string[]>([]);
  const [questionCount, setQuestionCount] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [showQuestion, setShowQuestion] = useState(false);

  const goToSetup = (categoryId: string | null) => {
    setPendingCategory(categoryId);
    setScreen("setup");
  };

  const startGame = useCallback(
    (categoryId: string | null, total: number) => {
      setSelectedCategory(categoryId);
      setUsedIds([]);
      setQuestionCount(0);

      const first = getRandomQuestion([], categoryId ?? undefined, []);
      if (!first) return;

      setCurrentQuestion(first);
      setUsedIds([first.id]);
      setLastCategories([first.category]);
      setQuestionCount(1);
      setTotalPerRound(total);
      setScreen("game");
      setShowQuestion(false);
      setTimeout(() => setShowQuestion(true), 100);
    },
    []
  );

  const nextQuestion = useCallback(() => {
    if (questionCount >= totalPerRound) {
      setScreen("done");
      return;
    }

    setIsFlipping(true);
    setShowQuestion(false);

    setTimeout(() => {
      const next = getRandomQuestion(
        usedIds,
        selectedCategory ?? undefined,
        lastCategories
      );

      if (!next) {
        setScreen("done");
        return;
      }

      setCurrentQuestion(next);
      setUsedIds((prev) => [...prev, next.id]);
      setLastCategories((prev) => {
        const updated = [...prev, next.category];
        // Keep track of the last 2 categories to avoid immediate repetition
        if (updated.length > 2) return updated.slice(-2);
        return updated;
      });
      setQuestionCount((c) => c + 1);
      setIsFlipping(false);
      setShowQuestion(true);
    }, 400);
  }, [questionCount, usedIds, selectedCategory, totalPerRound, lastCategories]);

  const reset = () => {
    setScreen("home");
    setCurrentQuestion(null);
    setUsedIds([]);
    setQuestionCount(0);
    setSelectedCategory(null);
    setPendingCategory(null);
    setLastCategories([]);
    setShowQuestion(false);
  };

  const standardCategories = categories.filter((c) =>
    !["truth", "deep_talk", "couple", "family_ramadan"].includes(c.id)
  );
  const gameModes = categories.filter((c) =>
    ["truth", "deep_talk", "couple", "family_ramadan"].includes(c.id)
  );

  const catInfo = categories.find((c) => c.id === selectedCategory);
  const progress = (questionCount / totalPerRound) * 100;

  return (
    <>
      <StarsBackground />

      <main
        style={{
          position: "relative",
          zIndex: 1,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px 16px",
        }}
      >
        {/* ── HOME SCREEN ── */}
        {screen === "home" && (
          <div
            className="animate-reveal"
            style={{ width: "100%", maxWidth: "480px", textAlign: "center" }}
          >
            {/* Moon decoration */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginBottom: "24px",
              }}
            >
              <div
                className="animate-float"
                style={{
                  fontSize: "72px",
                  filter: "drop-shadow(0 0 24px rgba(245,200,66,0.5))",
                  lineHeight: 1,
                }}
              >
                🌙
              </div>
            </div>

            {/* Arabic text */}
            <p
              className="font-arabic"
              style={{
                fontSize: "22px",
                color: "rgba(245,200,66,0.7)",
                marginBottom: "8px",
                letterSpacing: "0.05em",
              }}
            >
              رَمَضَانُ كَرِيمٌ
            </p>

            {/* Title */}
            <h1
              className="font-display shimmer-text"
              style={{
                fontSize: "clamp(36px, 10vw, 52px)",
                fontWeight: 700,
                lineHeight: 1.1,
                marginBottom: "12px",
                letterSpacing: "-0.01em",
              }}
            >
              Ramadan Quest
            </h1>

            <p
              style={{
                color: "rgba(254,249,238,0.55)",
                fontSize: "16px",
                lineHeight: 1.6,
                marginBottom: "40px",
                maxWidth: "320px",
                margin: "0 auto 40px",
              }}
            >
              Pertanyaan acak seputar Ramadan untuk dijawab bersama keluarga & teman
            </p>

            {/* Decorative divider */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "36px",
              }}
            >
              <div className="gold-divider" style={{ flex: 1 }} />
              <span style={{ color: "var(--gold-mid)", fontSize: "18px" }}>
                ✦
              </span>
              <div className="gold-divider" style={{ flex: 1 }} />
            </div>

            {/* Stats */}
            <div
              className="glass-card"
              style={{
                padding: "20px 24px",
                marginBottom: "28px",
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: "16px",
              }}
            >
              {[
                { value: `${questions.length}+`, label: "Pertanyaan" },
                { value: `${categories.length}`, label: "Kategori" },
                { value: "Bebas", label: "Per Ronde" },
              ].map((stat) => (
                <div key={stat.label} style={{ textAlign: "center" }}>
                  <div
                    className="shimmer-text font-display"
                    style={{ fontSize: "24px", fontWeight: 700 }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "rgba(254,249,238,0.4)",
                      marginTop: "2px",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Play buttons */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <button
                className="btn-gold"
                onClick={() => goToSetup(null)}
                style={{ padding: "18px 32px", fontSize: "17px", width: "100%" }}
              >
                🎲 Main Semua Kategori
              </button>
              
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <button
                  className="btn-outline"
                  onClick={() => setScreen("select")}
                  style={{ padding: "15px 12px", fontSize: "14px", width: "100%" }}
                >
                  🗂️ Pilih Kategori
                </button>
                <button
                  className="btn-outline"
                  onClick={() => {
                    const el = document.getElementById("game-modes-section");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  style={{ padding: "15px 12px", fontSize: "14px", width: "100%" }}
                >
                  ✨ Mode Spesial
                </button>
              </div>
            </div>

            {/* Game Modes Section */}
            <div id="game-modes-section" style={{ marginTop: "48px", textAlign: "left" }}>
              <h3 className="font-display" style={{ fontSize: "20px", color: "var(--gold-mid)", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
                <span>✦</span> Mode Game Spesial
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                {gameModes.map((mode) => (
                  <button
                    key={mode.id}
                    className="glass-card"
                    onClick={() => goToSetup(mode.id)}
                    style={{
                      padding: "16px",
                      textAlign: "left",
                      border: "1px solid rgba(255,255,255,0.08)",
                      background: "rgba(15,31,61,0.5)",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.borderColor = mode.color;
                      (e.currentTarget as HTMLButtonElement).style.background = `${mode.color}10`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.08)";
                      (e.currentTarget as HTMLButtonElement).style.background = "rgba(15,31,61,0.5)";
                    }}
                  >
                    <div style={{ fontSize: "24px", marginBottom: "8px" }}>{mode.emoji}</div>
                    <div style={{ fontSize: "14px", fontWeight: 700, color: "white" }}>{mode.label}</div>
                    <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", marginTop: "2px" }}>
                      {questions.filter(q => q.category === mode.id).length} soal
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Footer hint */}
            <p
              style={{
                marginTop: "32px",
                fontSize: "12px",
                color: "rgba(254,249,238,0.25)",
                lineHeight: 1.5,
              }}
            >
              💡 Jawab setiap pertanyaan dengan versimu sendiri
              <br />
              Tidak ada jawaban benar atau salah!
            </p>
          </div>
        )}

        {/* ── SELECT CATEGORY SCREEN ── */}
        {screen === "select" && (
          <div
            className="animate-reveal"
            style={{ width: "100%", maxWidth: "520px" }}
          >
            <button
              onClick={() => setScreen("home")}
              style={{
                background: "none",
                border: "none",
                color: "rgba(254,249,238,0.5)",
                cursor: "pointer",
                fontSize: "14px",
                marginBottom: "24px",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: 0,
                fontFamily: "Lato, sans-serif",
              }}
            >
              ← Kembali
            </button>

            <h2
              className="font-display"
              style={{
                fontSize: "28px",
                fontWeight: 600,
                color: "var(--gold-bright)",
                marginBottom: "6px",
              }}
            >
              Pilih Kategori
            </h2>
            <p
              style={{
                color: "rgba(254,249,238,0.45)",
                fontSize: "14px",
                marginBottom: "28px",
              }}
            >
              Fokus pada tema tertentu yang ingin dimainkan
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
                marginBottom: "20px",
              }}
            >
              {standardCategories.map((cat, i) => (
                <button
                  key={cat.id}
                  className="cat-card"
                  onClick={() => goToSetup(cat.id)}
                  style={{
                    padding: "20px 16px",
                    textAlign: "center",
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: "rgba(15,31,61,0.7)",
                    borderRadius: "18px",
                    cursor: "pointer",
                    animationDelay: `${i * 0.08}s`,
                    opacity: 0,
                    animation: `reveal-up 0.6s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s forwards`,
                    transition: "all 0.3s ease",
                    fontFamily: "Lato, sans-serif",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      cat.color;
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 0 20px ${cat.color}30`;
                    (e.currentTarget as HTMLButtonElement).style.transform =
                      "translateY(-4px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      "rgba(255,255,255,0.08)";
                    (e.currentTarget as HTMLButtonElement).style.boxShadow =
                      "none";
                    (e.currentTarget as HTMLButtonElement).style.transform =
                      "translateY(0)";
                  }}
                >
                  <div style={{ fontSize: "32px", marginBottom: "10px" }}>
                    {cat.emoji}
                  </div>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "rgba(254,249,238,0.9)",
                      lineHeight: 1.3,
                    }}
                  >
                    {cat.label}
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "rgba(254,249,238,0.35)",
                      marginTop: "4px",
                    }}
                  >
                    {questions.filter((q) => q.category === cat.id).length}{" "}
                    soal
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── SETUP SCREEN ── */}
        {screen === "setup" && (
          <div
            className="animate-reveal"
            style={{ width: "100%", maxWidth: "440px" }}
          >
            <button
              onClick={() => setScreen(pendingCategory !== null ? "select" : "home")}
              style={{
                background: "none",
                border: "none",
                color: "rgba(254,249,238,0.5)",
                cursor: "pointer",
                fontSize: "14px",
                marginBottom: "28px",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: 0,
                fontFamily: "Lato, sans-serif",
              }}
            >
              ← Kembali
            </button>

            {/* Icon */}
            <div style={{ textAlign: "center", marginBottom: "20px" }}>
              <div
                style={{
                  fontSize: "52px",
                  filter: "drop-shadow(0 0 16px rgba(245,200,66,0.4))",
                }}
              >
                🎯
              </div>
            </div>

            <h2
              className="font-display"
              style={{
                fontSize: "26px",
                fontWeight: 600,
                color: "var(--gold-bright)",
                marginBottom: "6px",
                textAlign: "center",
              }}
            >
              Berapa Pertanyaan?
            </h2>
            <p
              style={{
                color: "rgba(254,249,238,0.4)",
                fontSize: "14px",
                marginBottom: "32px",
                textAlign: "center",
              }}
            >
              Tentukan jumlah pertanyaan untuk sesi ini
              {pendingCategory && (
                <span>
                  {" "}· {categories.find((c) => c.id === pendingCategory)?.emoji}{" "}
                  <strong style={{ color: "rgba(254,249,238,0.65)" }}>
                    {categories.find((c) => c.id === pendingCategory)?.label}
                  </strong>
                </span>
              )}
            </p>

            {/* Option tiles */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
                marginBottom: "20px",
              }}
            >
              {QUESTION_OPTIONS.map((opt, i) => {
                const isSelected = totalPerRound === opt;
                const labels: Record<number, string> = {
                  5: "Santai",
                  10: "Seru",
                  15: "Semangat",
                  20: "Marathon",
                };
                const emojis: Record<number, string> = {
                  5: "☕",
                  10: "🌙",
                  15: "🔥",
                  20: "🏆",
                };
                return (
                  <button
                    key={opt}
                    onClick={() => setTotalPerRound(opt)}
                    style={{
                      padding: "20px 16px",
                      borderRadius: "18px",
                      border: isSelected
                        ? "2px solid var(--gold-mid)"
                        : "1px solid rgba(255,255,255,0.08)",
                      background: isSelected
                        ? "rgba(201,152,28,0.12)"
                        : "rgba(15,31,61,0.7)",
                      cursor: "pointer",
                      textAlign: "center",
                      fontFamily: "Lato, sans-serif",
                      transition: "all 0.25s ease",
                      boxShadow: isSelected
                        ? "0 0 20px rgba(201,152,28,0.25)"
                        : "none",
                      animationDelay: `${i * 0.06}s`,
                      opacity: 0,
                      animation: `reveal-up 0.5s cubic-bezier(0.16,1,0.3,1) ${i * 0.06}s forwards`,
                    }}
                  >
                    <div style={{ fontSize: "28px", marginBottom: "8px" }}>
                      {emojis[opt]}
                    </div>
                    <div
                      className={isSelected ? "shimmer-text font-display" : "font-display"}
                      style={{
                        fontSize: "32px",
                        fontWeight: 700,
                        color: isSelected ? undefined : "rgba(254,249,238,0.9)",
                        lineHeight: 1,
                        marginBottom: "4px",
                      }}
                    >
                      {opt}
                    </div>
                    <div
                      style={{
                        fontSize: "12px",
                        color: isSelected
                          ? "var(--gold-mid)"
                          : "rgba(254,249,238,0.35)",
                        fontWeight: isSelected ? 700 : 400,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {labels[opt]}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Custom stepper */}
            <div
              className="glass-card"
              style={{
                padding: "18px 20px",
                marginBottom: "24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
              }}
            >
              <span
                style={{
                  fontSize: "13px",
                  color: "rgba(254,249,238,0.5)",
                  flex: 1,
                }}
              >
                Atau atur sendiri
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <button
                  onClick={() => setTotalPerRound((v) => Math.max(1, v - 1))}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "10px",
                    border: "1px solid rgba(201,152,28,0.35)",
                    background: "rgba(201,152,28,0.08)",
                    color: "var(--gold-bright)",
                    fontSize: "20px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "Lato, sans-serif",
                    lineHeight: 1,
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "rgba(201,152,28,0.2)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "rgba(201,152,28,0.08)";
                  }}
                >
                  −
                </button>
                <span
                  className="font-display shimmer-text"
                  style={{ fontSize: "26px", fontWeight: 700, minWidth: "36px", textAlign: "center" }}
                >
                  {totalPerRound}
                </span>
                <button
                  onClick={() =>
                    setTotalPerRound((v) =>
                      Math.min(
                        pendingCategory
                          ? questions.filter((q) => q.category === pendingCategory).length
                          : questions.length,
                        v + 1
                      )
                    )
                  }
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "10px",
                    border: "1px solid rgba(201,152,28,0.35)",
                    background: "rgba(201,152,28,0.08)",
                    color: "var(--gold-bright)",
                    fontSize: "20px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "Lato, sans-serif",
                    lineHeight: 1,
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "rgba(201,152,28,0.2)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "rgba(201,152,28,0.08)";
                  }}
                >
                  +
                </button>
              </div>
            </div>

            <button
              className="btn-gold"
              onClick={() => startGame(pendingCategory, totalPerRound)}
              style={{ width: "100%", padding: "18px", fontSize: "17px" }}
            >
              Mulai {totalPerRound} Pertanyaan 🚀
            </button>
          </div>
        )}

        {/* ── GAME SCREEN ── */}
        {screen === "game" && currentQuestion && (
          <div
            style={{ width: "100%", maxWidth: "540px" }}
          >
            {/* Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "20px",
              }}
            >
              <button
                onClick={reset}
                style={{
                  background: "none",
                  border: "none",
                  color: "rgba(254,249,238,0.4)",
                  cursor: "pointer",
                  fontSize: "13px",
                  padding: 0,
                  fontFamily: "Lato, sans-serif",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLButtonElement).style.color =
                    "rgba(254,249,238,0.8)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLButtonElement).style.color =
                    "rgba(254,249,238,0.4)")
                }
              >
                ✕ Keluar
              </button>

              <div style={{ textAlign: "center" }}>
                <span
                  className="shimmer-text font-display"
                  style={{ fontSize: "20px", fontWeight: 600 }}
                >
                  {questionCount} / {totalPerRound}
                </span>
                {catInfo && (
                  <div
                    style={{
                      fontSize: "11px",
                      color: "rgba(254,249,238,0.4)",
                      marginTop: "2px",
                    }}
                  >
                    {catInfo.emoji} {catInfo.label}
                  </div>
                )}
              </div>

              <div style={{ width: "40px" }} />
            </div>

            {/* Progress bar */}
            <div className="progress-bar" style={{ marginBottom: "28px" }}>
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Question card */}
            <div
              className="question-card"
              style={{
                padding: "40px 32px 36px",
                marginBottom: "24px",
                opacity: showQuestion && !isFlipping ? 1 : 0,
                transform:
                  showQuestion && !isFlipping
                    ? "translateY(0) scale(1)"
                    : "translateY(16px) scale(0.97)",
                transition: "all 0.45s cubic-bezier(0.16,1,0.3,1)",
              }}
            >
              {/* Category & difficulty */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "28px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "20px" }}>
                    {currentQuestion.emoji}
                  </span>
                  <span
                    style={{
                      fontSize: "12px",
                      color: "rgba(254,249,238,0.5)",
                      textTransform: "uppercase",
                      letterSpacing: "0.07em",
                    }}
                  >
                    {
                      categories.find((c) => c.id === currentQuestion.category)
                        ?.label
                    }
                  </span>
                </div>
                <span
                  className={`difficulty-badge badge-${currentQuestion.difficulty}`}
                >
                  {currentQuestion.difficulty}
                </span>
              </div>

              {/* Divider */}
              <div className="gold-divider" style={{ marginBottom: "28px" }} />

              {/* The question */}
              <p
                className="font-display"
                style={{
                  fontSize: "clamp(18px, 5vw, 24px)",
                  fontWeight: 600,
                  lineHeight: 1.55,
                  color: "#fef9ee",
                  margin: 0,
                  fontStyle: "italic",
                }}
              >
                &ldquo;{currentQuestion.question}&rdquo;
              </p>

              {/* Bottom decoration */}
              <div
                style={{
                  marginTop: "28px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <div className="gold-divider" style={{ flex: 1 }} />
                <span style={{ color: "var(--gold-mid)", fontSize: "14px" }}>
                  ✦
                </span>
                <div className="gold-divider" style={{ flex: 1 }} />
              </div>

              {/* Hint */}
              <p
                style={{
                  marginTop: "20px",
                  fontSize: "12px",
                  color: "rgba(254,249,238,0.3)",
                  textAlign: "center",
                  marginBottom: 0,
                  fontStyle: "italic",
                }}
              >
                Jawab dengan ceritamu sendiri — tidak ada yang salah 🌙
              </p>
            </div>

            {/* Next button */}
            <button
              className="btn-gold"
              onClick={nextQuestion}
              disabled={isFlipping}
              style={{
                width: "100%",
                padding: "18px",
                fontSize: "16px",
                opacity: isFlipping ? 0.5 : 1,
                transition: "opacity 0.3s",
              }}
            >
              {questionCount >= totalPerRound
                ? "🎉 Selesai!"
                : "Pertanyaan Berikutnya →"}
            </button>

            {/* Skip */}
            <div style={{ textAlign: "center", marginTop: "12px" }}>
              <button
                onClick={nextQuestion}
                disabled={isFlipping}
                style={{
                  background: "none",
                  border: "none",
                  color: "rgba(254,249,238,0.25)",
                  cursor: "pointer",
                  fontSize: "13px",
                  padding: "8px",
                  fontFamily: "Lato, sans-serif",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color =
                    "rgba(254,249,238,0.6)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color =
                    "rgba(254,249,238,0.25)")
                }
              >
                Lewati pertanyaan ini
              </button>
            </div>
          </div>
        )}

        {/* ── DONE SCREEN ── */}
        {screen === "done" && (
          <div
            className="animate-scale-in"
            style={{ width: "100%", maxWidth: "440px", textAlign: "center" }}
          >
            <div
              style={{
                fontSize: "80px",
                marginBottom: "20px",
                filter: "drop-shadow(0 0 30px rgba(245,200,66,0.4))",
              }}
            >
              🎊
            </div>

            <h2
              className="font-display shimmer-text"
              style={{ fontSize: "36px", fontWeight: 700, marginBottom: "12px" }}
            >
              Luar Biasa!
            </h2>

            <p
              style={{
                color: "rgba(254,249,238,0.6)",
                fontSize: "16px",
                lineHeight: 1.6,
                marginBottom: "12px",
              }}
            >
              Kamu telah menyelesaikan{" "}
              <strong style={{ color: "var(--gold-bright)" }}>
                {totalPerRound} pertanyaan
              </strong>{" "}
              Ramadan!
            </p>

            <p
              className="font-arabic"
              style={{
                fontSize: "20px",
                color: "rgba(245,200,66,0.7)",
                marginBottom: "36px",
              }}
            >
              جَزَاكَ اللّٰهُ خَيْرًا
            </p>

            <div
              className="glass-card"
              style={{ padding: "24px", marginBottom: "28px" }}
            >
              <p
                style={{
                  color: "rgba(254,249,238,0.6)",
                  fontSize: "14px",
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                Semoga diskusi ini mempererat tali silaturahmi dan menambah
                kebermaknaan Ramadanmu. Berbagi cerita adalah salah satu cara
                merawat hubungan yang indah. 🌙
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <button
                className="btn-gold"
                onClick={() => goToSetup(selectedCategory)}
                style={{ padding: "17px", fontSize: "16px" }}
              >
                🔄 Main Lagi
              </button>
              <button
                className="btn-outline"
                onClick={reset}
                style={{ padding: "14px", fontSize: "15px" }}
              >
                🏠 Ke Beranda
              </button>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
