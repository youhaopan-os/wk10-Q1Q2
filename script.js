const states = {
  overview: {
    title: "先用血流動力學拆題",
    copy: "術中低血壓不能只看數字，而要回到心輸出量與全身血管阻力去拆。",
    note: "這一題如果同時出現 SpO2 與 EtCO2 下降，就不能只想成單純麻醉太深。",
    hot: [],
    meters: {
      co: { label: "中性", width: "48%", color: "linear-gradient(90deg, #80b9c3, #1e8695)" },
      svr: { label: "中性", width: "48%", color: "linear-gradient(90deg, #80b9c3, #1e8695)" },
    },
  },
  vasodilation: {
    title: "血管擴張時，阻力會先掉下來",
    copy: "Propofol 是最典型的原因之一。當全身血管阻力下降，血壓就會跟著掉。",
    note: "這一類最容易讓人先想到藥物因素，但本題不能只停在這裡。",
    hot: ["svr"],
    meters: {
      co: { label: "可能次發下降", width: "44%", color: "linear-gradient(90deg, #b9d5d9, #5a98a0)" },
      svr: { label: "明顯下降", width: "20%", color: "linear-gradient(90deg, #e0b058, #d56c58)" },
    },
  },
  hypovolemia: {
    title: "回心血量不足，也會讓血壓撐不住",
    copy: "即使沒有明顯出血，只要有效循環血量不夠，誘導後也可能迅速掉壓。",
    note: "禁食、脫水、微血管滲漏，都是臨床上很常見的背景因素。",
    hot: ["co"],
    meters: {
      co: { label: "下降", width: "28%", color: "linear-gradient(90deg, #e0b058, #d56c58)" },
      svr: { label: "視代償而定", width: "54%", color: "linear-gradient(90deg, #80b9c3, #1e8695)" },
    },
  },
  bradycardia: {
    title: "心跳掉一半，心輸出量也可能跟著掉",
    copy: "題目中病人心跳掉到 40 幾下，這本身就足以讓心輸出量大幅下降。",
    note: "這也是為什麼 atropine 在這一題會是一個重要處置，但仍要和 ABC 同步進行。",
    hot: ["co"],
    meters: {
      co: { label: "明顯下降", width: "18%", color: "linear-gradient(90deg, #e0b058, #d56c58)" },
      svr: { label: "中性或代償上升", width: "58%", color: "linear-gradient(90deg, #80b9c3, #1e8695)" },
    },
  },
  lowco: {
    title: "EtCO2 下降，也可能是在提醒心輸出量下降",
    copy: "EtCO2 除了反映通氣，也和肺血流有關，因此不能忽略心輸出量變差的可能。",
    note: "如果 EtCO2 下降又合併低氧，就更不能只想成一般藥物性低血壓。",
    hot: ["co"],
    meters: {
      co: { label: "持續下降", width: "16%", color: "linear-gradient(90deg, #e0b058, #d56c58)" },
      svr: { label: "不一定", width: "46%", color: "linear-gradient(90deg, #80b9c3, #1e8695)" },
    },
  },
  anaphylaxis: {
    title: "本題真正要先想到的是急性心肺事件",
    copy: "通氣失敗、嚴重支氣管痙攣、圍術期過敏性休克，都比單純的 propofol 降壓更危險。",
    note: "題目特別寫抗生素尚未施打，就是提醒我們要把 rocuronium 列入高度懷疑。",
    hot: ["co", "svr"],
    meters: {
      co: { label: "可能下降", width: "24%", color: "linear-gradient(90deg, #e0b058, #d56c58)" },
      svr: { label: "大幅下降", width: "12%", color: "linear-gradient(90deg, #e0b058, #d56c58)" },
    },
  },
};

const drugData = {
  propofol: {
    label: "常見誘導藥",
    name: "Propofol",
    summary: "臨床最常用的靜脈誘導藥之一，優點是起效快、恢復快、止吐、深度好控制。",
    hemo: "以血管擴張與心血管抑制為主，常見血壓下降，合併 opioid 或正壓通氣時更明顯。",
    caution: "高齡、脫水、原本就低血壓，或心血管儲備較差的病人，要更注意掉壓風險。",
    why: "雖然有降壓風險，但它的起效、恢復、止吐與可滴定性都很好，因此仍是臨床主流。",
    snapshot: {
      pressure: "血壓趨勢：下降",
      airway: "氣道影響：中性",
      recovery: "恢復速度：快",
      dial: "rotate(-52deg)",
    },
    bars: {
      bp: "82%",
      symp: "16%",
      analgesia: "18%",
    },
  },
  ketamine: {
    label: "解離型麻醉藥",
    name: "Ketamine",
    summary: "對血流動力學較友善，常用在需要保留灌流壓、又希望兼顧止痛的病人。",
    hemo: "以交感刺激為主，常使血壓、心跳與心輸出量上升，或至少比較能維持。",
    caution: "要留意心跳過快、血壓過高、惡夢、唾液分泌增加與甦醒期譫妄等問題。",
    why: "在原本就低血壓、脫水、失血風險高，或有支氣管痙攣風險的病人，臨床吸引力很高。",
    snapshot: {
      pressure: "血壓趨勢：維持或上升",
      airway: "氣道影響：支氣管擴張",
      recovery: "恢復速度：中等",
      dial: "rotate(48deg)",
    },
    bars: {
      bp: "28%",
      symp: "86%",
      analgesia: "74%",
    },
  },
};

const vizTitle = document.getElementById("viz-title");
const vizCopy = document.getElementById("viz-copy");
const vizNote = document.getElementById("viz-note");
const meterCo = document.getElementById("meter-co");
const meterSvr = document.getElementById("meter-svr");
const meterFillCo = document.getElementById("meter-fill-co");
const meterFillSvr = document.getElementById("meter-fill-svr");
const allSteps = document.querySelectorAll(".step");
const diagramNodes = document.querySelectorAll("[data-node]");

const updateViz = (stateKey) => {
  const state = states[stateKey];
  if (!state) return;

  vizTitle.textContent = state.title;
  vizCopy.textContent = state.copy;
  vizNote.textContent = state.note;

  diagramNodes.forEach((node) => {
    const active = state.hot.includes(node.dataset.node);
    node.classList.toggle("is-hot", active);
  });

  meterCo.textContent = state.meters.co.label;
  meterSvr.textContent = state.meters.svr.label;
  meterFillCo.style.width = state.meters.co.width;
  meterFillSvr.style.width = state.meters.svr.width;
  meterFillCo.style.background = state.meters.co.color;
  meterFillSvr.style.background = state.meters.svr.color;
};

const stepObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      allSteps.forEach((step) => step.classList.remove("is-active"));
      entry.target.classList.add("is-active");
      updateViz(entry.target.dataset.state);
    });
  },
  {
    rootMargin: "-30% 0px -45% 0px",
    threshold: 0.2,
  }
);

allSteps.forEach((step) => stepObserver.observe(step));

const drugButtons = document.querySelectorAll(".toggle-group__btn");
const drugLabel = document.getElementById("drug-label");
const drugName = document.getElementById("drug-name");
const drugSummary = document.getElementById("drug-summary");
const drugHemo = document.getElementById("drug-hemo");
const drugCaution = document.getElementById("drug-caution");
const drugWhy = document.getElementById("drug-why");
const snapshotPressure = document.getElementById("snapshot-pressure");
const snapshotAirway = document.getElementById("snapshot-airway");
const snapshotRecovery = document.getElementById("snapshot-recovery");
const dialNeedle = document.getElementById("dial-needle");
const barBp = document.getElementById("bar-bp");
const barSymp = document.getElementById("bar-symp");
const barAnalgesia = document.getElementById("bar-analgesia");

const updateDrug = (drugKey) => {
  const drug = drugData[drugKey];
  if (!drug) return;

  drugLabel.textContent = drug.label;
  drugName.textContent = drug.name;
  drugSummary.textContent = drug.summary;
  drugHemo.textContent = drug.hemo;
  drugCaution.textContent = drug.caution;
  drugWhy.textContent = drug.why;
  snapshotPressure.textContent = drug.snapshot.pressure;
  snapshotAirway.textContent = drug.snapshot.airway;
  snapshotRecovery.textContent = drug.snapshot.recovery;
  dialNeedle.style.transform = `translateX(-50%) ${drug.snapshot.dial}`;
  barBp.style.width = drug.bars.bp;
  barSymp.style.width = drug.bars.symp;
  barAnalgesia.style.width = drug.bars.analgesia;

  drugButtons.forEach((button) => {
    const selected = button.dataset.drug === drugKey;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-selected", selected ? "true" : "false");
  });
};

drugButtons.forEach((button) => {
  button.addEventListener("click", () => updateDrug(button.dataset.drug));
});

updateDrug("propofol");

const resultBox = document.getElementById("priority-result");
const priorityChips = document.querySelectorAll(".priority-chip");

priorityChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const isCorrect = chip.dataset.priority === "correct";
    chip.classList.remove("is-correct", "is-later");
    chip.classList.add(isCorrect ? "is-correct" : "is-later");

    resultBox.textContent = isCorrect
      ? "這是本題應該優先做的事。先穩定 ABC，再同步處理循環，才不會把真正危險的原因漏掉。"
      : "這個選項不是完全不重要，但不應該排在最前面。本題最怕的是通氣與循環同時失控。";
  });
});

const quizButtons = document.querySelectorAll(".quiz-card__button");
quizButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const answer = button.dataset.answer;
    const answerBox = button.nextElementSibling;
    answerBox.textContent = answer;
  });
});
