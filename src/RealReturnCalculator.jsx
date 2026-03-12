import { useState, useCallback, useRef, useEffect } from "react";

// Men Who Invest — Real Return Calculator
// Brand colors matched to newsletter template

const COLORS = {
  ink: "#1A1A1A",
  inkLight: "#3D3D3D",
  cream: "#FAF7F2",
  creamDark: "#F0EBE1",
  gold: "#C4973B",
  goldLight: "#E8D5A3",
  accent: "#2C4A2E",
  rule: "#D4CFC5",
  red: "#9B2C2C",
  green: "#276749",
  bg: "#EDEBE6",
};

// 2025 benchmark data from research
const DEFAULTS = {
  inflation: 2.8, // ~2.7% Dec 2025 CPI annual
  goldReturn: 55.0, // Gold up ~55% full year 2025
  sp500Return: 17.9, // S&P 500 total return ~17.88% for 2025
};

function calcReal(nominal, inflation) {
  return ((1 + nominal / 100) / (1 + inflation / 100) - 1) * 100;
}

function formatPct(val) {
  const sign = val >= 0 ? "+" : "";
  return `${sign}${val.toFixed(2)}%`;
}

function LensCard({ number, title, value, description, isPositive }) {
  return (
    <div
      style={{
        borderLeft: `3px solid ${COLORS.gold}`,
        paddingLeft: 18,
        marginBottom: 20,
        animation: "fadeSlide 0.5s ease forwards",
        animationDelay: `${number * 0.1}s`,
        opacity: 0,
      }}
    >
      <div
        style={{
          fontFamily: "'Trebuchet MS', sans-serif",
          fontWeight: 700,
          fontSize: 11,
          textTransform: "uppercase",
          letterSpacing: "1.5px",
          color: COLORS.accent,
          marginBottom: 4,
        }}
      >
        Lens {number} · {title}
      </div>
      <div
        style={{
          fontSize: 32,
          fontWeight: 700,
          fontFamily: "'Georgia', serif",
          color: isPositive ? COLORS.green : COLORS.red,
          lineHeight: 1.2,
          marginBottom: 4,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontSize: 14,
          color: COLORS.inkLight,
          lineHeight: 1.5,
          fontFamily: "'Helvetica Neue', Helvetica, sans-serif",
        }}
      >
        {description}
      </div>
    </div>
  );
}

function InputSlider({ label, value, onChange, min, max, step, suffix = "%" }) {
  const sliderRef = useRef(null);
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div style={{ marginBottom: 24 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 8,
        }}
      >
        <label
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: COLORS.inkLight,
            fontFamily: "'Trebuchet MS', sans-serif",
            textTransform: "uppercase",
            letterSpacing: "0.8px",
          }}
        >
          {label}
        </label>
        <div style={{ display: "flex", alignItems: "baseline", gap: 2 }}>
          <input
            type="number"
            value={value}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              if (!isNaN(v)) onChange(Math.min(max, Math.max(min, v)));
            }}
            step={step}
            style={{
              width: 72,
              textAlign: "right",
              fontSize: 20,
              fontWeight: 700,
              fontFamily: "'Georgia', serif",
              color: COLORS.ink,
              border: "none",
              borderBottom: `2px solid ${COLORS.gold}`,
              background: "transparent",
              outline: "none",
              padding: "2px 0",
            }}
          />
          <span
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: COLORS.inkLight,
              fontFamily: "'Georgia', serif",
            }}
          >
            {suffix}
          </span>
        </div>
      </div>
      <div
        style={{
          position: "relative",
          height: 6,
          background: COLORS.creamDark,
          borderRadius: 3,
          cursor: "pointer",
        }}
        ref={sliderRef}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            height: "100%",
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${COLORS.gold}, ${COLORS.goldLight})`,
            borderRadius: 3,
            transition: "width 0.1s ease",
          }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          style={{
            position: "absolute",
            top: -8,
            left: 0,
            width: "100%",
            height: 22,
            opacity: 0,
            cursor: "pointer",
            zIndex: 2,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: `${pct}%`,
            transform: "translate(-50%, -50%)",
            width: 18,
            height: 18,
            borderRadius: "50%",
            background: COLORS.ink,
            border: `3px solid ${COLORS.gold}`,
            boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
            transition: "left 0.1s ease",
            pointerEvents: "none",
          }}
        />
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: 4,
          fontSize: 10,
          color: COLORS.rule,
          fontFamily: "'Trebuchet MS', sans-serif",
        }}
      >
        <span>
          {min}
          {suffix}
        </span>
        <span>
          {max}
          {suffix}
        </span>
      </div>
    </div>
  );
}

export default function RealReturnCalculator() {
  const [nominal, setNominal] = useState(11.2);
  const [inflation, setInflation] = useState(DEFAULTS.inflation);
  const [goldReturn, setGoldReturn] = useState(DEFAULTS.goldReturn);
  const [sp500Return, setSp500Return] = useState(DEFAULTS.sp500Return);
  const [showResults, setShowResults] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const realCPI = calcReal(nominal, inflation);
  const realGold = nominal - goldReturn;
  const relSP500 = nominal - sp500Return;

  const handleCalculate = useCallback(() => {
    setShowResults(true);
  }, []);

  const verdict =
    realCPI > 0 && realGold > 0 && relSP500 > 0
      ? "You're beating inflation, gold, and the S&P 500. Rare air."
      : realCPI > 0 && relSP500 > 0
        ? "You're beating inflation and the market — but gold outpaced you. Stay honest."
        : realCPI > 0
          ? "You're ahead of inflation, but behind the benchmarks. Are you being compensated for your risk?"
          : "Inflation ate your gains. Your portfolio grew on paper, but your purchasing power shrank.";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: COLORS.bg,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "32px 16px",
        fontFamily: "'Helvetica Neue', Helvetica, sans-serif",
      }}
    >
      <style>{`
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        input[type="number"]::-webkit-inner-spin-button,
        input[type="number"]::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type="number"] { -moz-appearance: textfield; }
      `}</style>

      <div
        style={{
          width: "100%",
          maxWidth: 480,
          background: COLORS.cream,
          borderRadius: 2,
          boxShadow:
            "0 1px 3px rgba(0,0,0,0.08), 0 8px 40px rgba(0,0,0,0.04)",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: COLORS.ink,
            padding: "14px 28px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: "'Trebuchet MS', sans-serif",
              fontWeight: 700,
              fontSize: 11,
              letterSpacing: "2.5px",
              textTransform: "uppercase",
              color: COLORS.gold,
            }}
          >
            Men Who Invest
          </span>
          <span
            style={{
              fontFamily: "'Trebuchet MS', sans-serif",
              fontSize: 10,
              letterSpacing: "1px",
              color: "#666",
              textTransform: "uppercase",
            }}
          >
            Real Return Calculator
          </span>
        </div>

        {/* Title area */}
        <div
          style={{
            padding: "32px 28px 24px",
            borderBottom: `1px solid ${COLORS.rule}`,
          }}
        >
          <h1
            style={{
              fontFamily: "'Georgia', serif",
              fontWeight: 700,
              fontSize: 26,
              lineHeight: 1.2,
              color: COLORS.ink,
              margin: 0,
              marginBottom: 8,
            }}
          >
            Are You Actually
            <br />
            Wealthier?
          </h1>
          <p
            style={{
              fontSize: 14,
              color: COLORS.inkLight,
              margin: 0,
              lineHeight: 1.6,
            }}
          >
            Your brokerage shows nominal returns. This calculator shows the
            truth — through four lenses.
          </p>
        </div>

        {/* Input Section */}
        <div style={{ padding: "28px 28px 8px" }}>
          <InputSlider
            label="Your Portfolio Return"
            value={nominal}
            onChange={(v) => {
              setNominal(v);
              setShowResults(false);
            }}
            min={-50}
            max={100}
            step={0.1}
          />

          <InputSlider
            label="Inflation Rate (CPI)"
            value={inflation}
            onChange={(v) => {
              setInflation(v);
              setShowResults(false);
            }}
            min={0}
            max={15}
            step={0.1}
          />

          {/* Advanced toggle */}
          <div
            onClick={() => setShowAdvanced(!showAdvanced)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              cursor: "pointer",
              marginBottom: showAdvanced ? 20 : 8,
              userSelect: "none",
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: COLORS.gold,
                fontFamily: "'Trebuchet MS', sans-serif",
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
            >
              {showAdvanced ? "▾" : "▸"} Benchmark Assumptions
            </span>
          </div>

          {showAdvanced && (
            <div
              style={{
                animation: "fadeIn 0.3s ease",
                padding: "16px 20px",
                background: COLORS.creamDark,
                borderRadius: 2,
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: COLORS.inkLight,
                  marginBottom: 16,
                  lineHeight: 1.5,
                  fontFamily: "'Trebuchet MS', sans-serif",
                }}
              >
                Pre-filled with 2025 actuals. Adjust to match your timeframe.
              </div>
              <InputSlider
                label="Gold Annual Return"
                value={goldReturn}
                onChange={(v) => {
                  setGoldReturn(v);
                  setShowResults(false);
                }}
                min={-50}
                max={100}
                step={0.1}
              />
              <InputSlider
                label="S&P 500 Total Return"
                value={sp500Return}
                onChange={(v) => {
                  setSp500Return(v);
                  setShowResults(false);
                }}
                min={-30}
                max={60}
                step={0.1}
              />
            </div>
          )}
        </div>

        {/* Calculate button */}
        <div style={{ padding: "0 28px 28px" }}>
          <button
            onClick={handleCalculate}
            style={{
              width: "100%",
              padding: "16px",
              background: COLORS.ink,
              color: COLORS.gold,
              border: "none",
              borderRadius: 2,
              fontSize: 14,
              fontWeight: 700,
              fontFamily: "'Trebuchet MS', sans-serif",
              letterSpacing: "2px",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "#2a2a2a";
              e.target.style.transform = "translateY(-1px)";
              e.target.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = COLORS.ink;
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "none";
            }}
          >
            Show My Real Returns
          </button>
        </div>

        {/* Results */}
        {showResults && (
          <div
            style={{
              borderTop: `1px solid ${COLORS.rule}`,
              animation: "fadeIn 0.4s ease",
            }}
          >
            {/* Nominal vs Real comparison bar */}
            <div
              style={{
                padding: "24px 28px",
                background: COLORS.creamDark,
                display: "flex",
                justifyContent: "center",
                gap: 48,
              }}
            >
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    color: COLORS.inkLight,
                    fontFamily: "'Trebuchet MS', sans-serif",
                    marginBottom: 4,
                  }}
                >
                  Your App Says
                </div>
                <div
                  style={{
                    fontSize: 36,
                    fontWeight: 700,
                    fontFamily: "'Georgia', serif",
                    color: COLORS.inkLight,
                    textDecoration: "line-through",
                    textDecorationColor: COLORS.red,
                    opacity: 0.6,
                  }}
                >
                  {formatPct(nominal)}
                </div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    color: COLORS.accent,
                    fontFamily: "'Trebuchet MS', sans-serif",
                    marginBottom: 4,
                  }}
                >
                  Reality (CPI-Adjusted)
                </div>
                <div
                  style={{
                    fontSize: 36,
                    fontWeight: 700,
                    fontFamily: "'Georgia', serif",
                    color: realCPI >= 0 ? COLORS.green : COLORS.red,
                  }}
                >
                  {formatPct(realCPI)}
                </div>
              </div>
            </div>

            {/* Four Lenses */}
            <div style={{ padding: "28px 28px 12px" }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  color: COLORS.inkLight,
                  fontFamily: "'Trebuchet MS', sans-serif",
                  marginBottom: 20,
                }}
              >
                The Four Lenses
              </div>

              <LensCard
                number={1}
                title="Inflation-Adjusted"
                value={formatPct(realCPI)}
                description={`After ${inflation}% inflation, your real purchasing power ${realCPI >= 0 ? "grew" : "shrank"} by this amount.`}
                isPositive={realCPI >= 0}
              />

              <LensCard
                number={2}
                title="Purchasing Power"
                value={
                  realCPI >= 0
                    ? `$${(1000 + 1000 * (realCPI / 100)).toFixed(0)}`
                    : `$${(1000 + 1000 * (realCPI / 100)).toFixed(0)}`
                }
                description={`Every $1,000 you had is now worth ${realCPI >= 0 ? "more" : "less"} in real terms. Your local costs may differ from CPI.`}
                isPositive={realCPI >= 0}
              />

              <LensCard
                number={3}
                title="Gold-Denominated"
                value={formatPct(realGold)}
                description={`Gold returned ${goldReturn}% this period. ${realGold >= 0 ? "You outpaced the oldest store of value." : "Gold outran your portfolio — you got diluted in hard-money terms."}`}
                isPositive={realGold >= 0}
              />

              <LensCard
                number={4}
                title="Benchmark-Relative"
                value={formatPct(relSP500)}
                description={`The S&P 500 returned ${sp500Return}%. ${relSP500 >= 0 ? "Your stock-picking added value over indexing." : "You'd have done better just buying an index fund."}`}
                isPositive={relSP500 >= 0}
              />
            </div>

            {/* Verdict */}
            <div
              style={{
                margin: "0 28px 28px",
                padding: "20px 24px",
                background: COLORS.ink,
                borderRadius: 2,
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: 4,
                  height: "100%",
                  background: COLORS.gold,
                  borderRadius: "2px 0 0 2px",
                }}
              />
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  color: COLORS.gold,
                  fontFamily: "'Trebuchet MS', sans-serif",
                  marginBottom: 8,
                }}
              >
                The Verdict
              </div>
              <div
                style={{
                  fontFamily: "'Georgia', serif",
                  fontSize: 16,
                  lineHeight: 1.6,
                  color: COLORS.cream,
                }}
              >
                {verdict}
              </div>
            </div>

            {/* Formula footnote */}
            <div
              style={{
                padding: "16px 28px 24px",
                borderTop: `1px solid ${COLORS.rule}`,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: "#999",
                  lineHeight: 1.6,
                  fontFamily: "'Trebuchet MS', sans-serif",
                }}
              >
                <strong style={{ color: COLORS.inkLight }}>The math:</strong>{" "}
                Real Return = ((1 + Return) ÷ (1 + Inflation)) − 1. Benchmarks
                pre-filled with 2025 data (CPI: 2.8%, Gold: +55%, S&P 500:
                +17.9%). Adjust to match your period.
              </div>
            </div>
          </div>
        )}

        {/* Subscribe Form */}
        <div
          style={{
            padding: "0 28px 28px",
            borderTop: showResults ? `1px solid ${COLORS.rule}` : "none",
            paddingTop: showResults ? 28 : 0,
          }}
        >
          <iframe
            src="https://subscribe-forms.beehiiv.com/7428b3c8-26a8-490c-94f4-fac54de59773"
            frameBorder="0"
            scrolling="no"
            style={{
              width: "100%",
              height: 461,
              margin: 0,
              borderRadius: 0,
              background: "transparent",
              border: "none",
              maxWidth: "100%",
            }}
          />
        </div>

        {/* Footer */}
        <div
          style={{
            background: COLORS.ink,
            padding: "14px 28px",
            textAlign: "center",
            fontFamily: "'Trebuchet MS', sans-serif",
            fontSize: 10,
            color: "#555",
            letterSpacing: "0.5px",
          }}
        >
          © 2026 Men Who Invest · Not financial advice
        </div>
      </div>
    </div>
  );
}
