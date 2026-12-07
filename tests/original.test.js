const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const bank = require("../data/original-bank.json");
const { isOriginalQuestion, isOriginalAttempt } = require("../original-model");
const { stats } = require("../study");
const { buildGptPrompt } = require("../gpt-helper");
test("原創題為獨立原創草稿，四科分類，附完整解題、四選項理由與參考來源", () => {
  assert.ok(bank.length >= 168, "已發布題庫不應縮減");
  assert.equal(new Set(bank.map((q) => q.id)).size, bank.length);
  assert.equal(new Set(bank.map((q) => q.question)).size, bank.length);
  const official = ["structure", "environment", "law", "construction"].flatMap(
    (s) => require("../data/" + s + "-bank.json"),
  );
  const old = new Set(official.map((q) => q.question));
  for (const [slug, count] of Object.entries({structure:60, environment:60, law:20, construction:28})) {
    const subset = bank.filter((q) => q.slug === slug);
    assert.ok(subset.length >= count);
    for (let i = 0; i < 4; i++)
      assert.ok(subset.filter((q) => q.answer === i).length >= count / 4);
  }
  for (const q of bank) {
    assert.ok(isOriginalQuestion(q));
    assert.equal(q.year, 0);
    assert.equal(q.reviewStatus, "unreviewed");
    assert.equal(q.explanationStatus, "draft");
    assert.ok(!old.has(q.question));
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options).size, 4);
    assert.equal(q.optionExplanations.length, 4);
    assert.ok(q.solution.length > 60, q.id);
    assert.match(q.optionExplanations[q.answer], /^正確：/);
    assert.ok(q.explanationSources.length);
    assert.ok(q.explanationSources.every((s) => s.url.startsWith("https://")));
  }
  const browser = vm.runInNewContext(
    fs.readFileSync("data/original-bank.js", "utf8") +
      ";JSON.stringify(originalBank)",
  );
  assert.deepEqual(JSON.parse(browser), bank);
});
function expected(c) {
  switch (c.kind) {
    case "reflected_sound_delay_ms":
      return Number((1000 * (c.reflectionM / c.soundSpeed - c.directM / c.soundSpeed)).toFixed(1));
    case "total_cooling_cop":
      return Number((c.output.reduce((a,b)=>a+b) / c.input.reduce((a,b)=>a+b)).toFixed(2));
    case "layer_mass_per_square_meter":
      return (c.density / 1000) * c.thicknessMm;
    case "truss_section_signed":
      return c.momentCW / -c.height;
    case "pseudo_spectral_displ":
      return Math.round(1e3*c.ag*c.g * (c.T / (2*Math.PI)) ** 2)/1e3;
    case "poisson_exceedance":
      return Math.round(-1000*Math.expm1(-c.years/c.returnYears))/10;
    case "roof_connected_rain":
      return c.area*c.depthmm/1000;
    case "cistern_event_gain":
      return Math.min(c.capacity, c.initial+c.inflow)-c.initial;
    case "cut_stock_one_long": {
      const plans = [];
      for (let i = 0; i * c.longLength <= c.stock; i++)
        for (let j = 0; i * c.longLength + j * c.shortLength <= c.stock; j++)
          if (i || j) plans.push([i, j]);
      const memo = new Map();
      const fewest = (a, b) => {
        if (!a && !b) return 0;
        const key = a + ":" + b;
        if (!memo.has(key)) memo.set(key, Math.min(...plans
          .filter(([i,j]) => i <= a && j <= b)
          .map(([i,j]) => 1 + fewest(a-i,b-j))));
        return memo.get(key);
      };
      return fewest(c.longCount, c.shortCount);
    }
    case "temperature_time_factor":
      return c.temps.reduce((sum, temp, i) => sum + temp*c.hours[i], 0)
        - c.datum*c.hours.reduce((sum,h) => sum+h,0);
    case "fan_affinity_power":
      return 100 * c.speedRatio * (c.speedRatio * c.speedRatio);
    case "heating_evaporator_balance":
      return c.heatOut - c.electricIn;
    case "beam_udl":
      return (c.w * c.L ** 2) / 8;
    case "reaction":
      return (c.P * (c.L - c.a)) / c.L;
    case "cantilever":
      return c.P * c.L;
    case "axial_stress":
      return (c.N * 1000) / c.A;
    case "axial_delta":
      return (c.N * 1000 * c.L) / (c.E * c.A);
    case "inertia_ratio":
      return c.factor ** 3;
    case "bending_stress":
      return (c.M * 1e6) / ((c.b * c.h ** 2) / 6);
    case "euler_length":
      return 1 / c.factor ** 2;
    case "euler_K":
      return (c.K2 / c.K1) ** 2;
    case "deflection_span":
      return c.factor ** 4;
    case "parallel_columns":
      return (c.total * c.ratio) / (c.ratio + 1);
    case "frequency":
      return Math.round((Math.sqrt(c.k / c.m) / (2 * Math.PI)) * 100) / 100;
    case "period_stiffness":
      return 1 / Math.sqrt(c.factor);
    case "pdelta":
      return c.P * c.delta;
    case "story_shear":
      return c.loads.reduce((a, b) => a + b, 0);
    case "thermal_stress":
      return -c.E * c.alpha * c.dT;
    case "deflection_I":
      return 1 / c.factor;
    case "bearing":
      return c.N / (c.b * c.L);
    case "torsion":
      return c.F * c.e;
    case "heat_flow":
      return c.U * c.A * c.dT;
    case "thermal_R":
      return c.d / c.k;
    case "series_U":
      return 1 / c.R.reduce((a, b) => a + b, 0);
    case "parallel_U":
      return c.f * c.U1 + (1 - c.f) * c.U2;
    case "solar":
      return c.A * c.G * c.shgc;
    case "ach":
      return c.Q / c.V;
    case "co2":
      return c.G / ((c.Ci - c.Co) * 1e-6);
    case "sensible":
      return c.rho * c.cp * c.Q * c.dT;
    case "recovery":
      return c.outdoor + c.eff * (c.exhaust - c.outdoor);
    case "pump":
      return (c.rho * c.g * c.Q * c.H) / c.eta;
    case "illuminance":
      return c.I / c.r ** 2;
    case "lumen":
      return Math.ceil((c.E * c.A) / (c.flux * c.UF * c.MF));
    case "sabine":
      return Math.round(((0.161 * c.V) / c.A) * 100) / 100;
    case "sound_sum":
      return Math.round(c.level + 10 * Math.log10(c.count));
    case "sound_distance":
      return Math.round(20 * Math.log10(c.r2 / c.r1));
    case "mass_law":
      return Math.round(20 * Math.log10(c.factor));
    case "cop":
      return c.cooling / c.power;
    case "shf":
      return c.sensible / (c.sensible + c.latent);
    case "runoff":
      return Math.round(((c.C * c.i * c.A) / 3600) * 100) / 100;
    case "partial_udl":
      return c.w * c.a ** 2 / (2 * c.L);
    case "couple_reaction":
      return -c.M / c.L;
    case "cantilever_cut":
      return c.w * (c.L - c.x) ** 2 / 2;
    case "triangular_truss":
      return c.P * c.b / (4 * c.h);
    case "stepped_bar":
      return c.N / c.E * (c.L1 / c.A1 + c.L2 / c.A2);
    case "thermal_restraint_released":
      return c.E * c.A * (c.move / c.L - c.alpha * c.dT) / 1000;
    case "parallel_axis":
      return 2 * c.I + 2 * c.A * c.d ** 2;
    case "combined_stress":
      return c.N * 1000 / c.A - c.M * 1e6 / c.S;
    case "buckling_axes":
      return c.Iratio / c.Lratio ** 2;
    case "bearing_eccentric":
      return c.N / (c.b * c.L) + (c.N * c.e) / (c.b * c.L ** 2 / 6);
    case "series_springs":
      return c.P / ((c.k1 * c.k2) / (c.k1 + c.k2));
    case "beam_deflection_ratio":
      return (5 / 384) / (1 / 48);
    case "initial_velocity_amplitude":
      return Math.sqrt(c.m * c.v ** 2 / c.k);
    case "overturning":
      return c.forces.reduce((sum, F, i) => sum + F * c.heights[i], 0);
    case "rigidity_center":
      return c.x.reduce((sum, x, i) => sum + x * c.k[i], 0) / c.k.reduce((a, b) => a + b);
    case "rectangle_shear":
      return c.V * (c.b * c.h ** 2 / 8) / ((c.b * c.h ** 3 / 12) * c.b);
    case "surface_temp":
      return c.Ti - c.Rsi / c.R * (c.Ti - c.To);
    case "thermal_bridge":
      return c.U * c.A * c.dT + c.psi * c.L * c.dT;
    case "condensate":
      return 3600 * c.m * (c.w1 - c.w2);
    case "mix_humidity":
      return (c.m1 * c.w1 + c.m2 * c.w2) / (c.m1 + c.m2);
    case "decay_ventilation":
      return +(-Math.log((c.C - c.Co) / (c.C0 - c.Co)) / c.N).toFixed(2);
    case "outdoor_air":
      return c.supply - c.recirc;
    case "clean_air":
      return c.Q * c.eff;
    case "fan_power":
      return c.Q * c.p / c.eff / 1000;
    case "sum_energy":
      return c.P1 * c.t1 + c.P2 * c.t2;
    case "cos_illuminance":
      return +(c.I * Math.cos(c.theta * Math.PI / 180) / c.r ** 2).toFixed(2);
    case "daylight_factor":
      return c.inside / c.outside * 100;
    case "off_axis_light": {
      const r = Math.hypot(c.h, c.x);
      return +(c.E * Math.pow(c.h / r, 3)).toFixed(2);
    }
    case "levels_sum":
      return +(10 * Math.log10(10 ** (c.L1 / 10) + 10 ** (c.L2 / 10))).toFixed(1);
    case "composite_sound":
      return Math.round(-10 * Math.log10((c.open + (c.total - c.open) * 10 ** (-c.R / 10)) / c.total));
    case "sabine_retrofit":
      return +(c.A / (c.A + c.S * (c.a2 - c.a1))).toFixed(2);
    case "overhang_shade":
      return c.d * Math.tan(c.alpha * Math.PI / 180) / c.H * 100;
    case "hydrostatic":
      return c.rho * c.g * c.h / 1000;
    case "continuity_diameter":
      return (c.D1 / c.D2) ** 2;
    case "enthalpy_cooling":
      return c.m * (c.h1 - c.h2);
    case "relative_compaction":
      return +(100 * (c.wet / (1 + c.moisture)) / c.maximum).toFixed(1);
    case "leveling":
      return c.base + c.bs - c.fs;
    case "tile_run":
      return c.tiles * c.unit + (c.tiles - 1) * c.inner + 2 * c.end;
    case "batch_water":
      return c.target - c.surface;
    case "linear_screed":
      return c.area * (c.thin + c.thick) / 2000;
    case "linear_expansion":
      return c.alpha * c.Lmm * c.dT;
    case "wood_moisture":
      return (c.wet / c.dry - 1) * 100;
    case "cpm_merge":
      return Math.max(c.setup + c.first + c.finish, c.setup + c.second + c.finish);
    case "cylinder_strength":
      return Math.round((c.load * 4000 / (Math.PI * c.diameter ** 2)) * 10) / 10;
    case "dry_film":
      return c.solids / (1 / c.wet);
    case "concrete_yield":
      return c.mass * (1 / c.density);
    case "section_reduction":
      return 100 * (c.original ** 2 - c.failed ** 2) / c.original ** 2;
    case "nominal_shaft":
      return Number(((c.d ** 2) * (Math.PI / 4) * c.length).toFixed(2));
    case "joint_oblique":
      return c.vertical / c.dy * c.dx - c.horizontal;
    default:
      throw Error("未驗算公式 " + c.kind);
  }
}
test("數值或比例題依力學、熱流、聲能及單位轉換獨立重算，答案選項唯一", () => {
  const numeric = bank.filter((q) => q.calculation);
  assert.ok(numeric.length >= 119);
  for (const q of numeric) {
    const value = expected(q.calculation);
    assert.ok(
      Math.abs(value - q.choiceValues[q.answer]) < 1e-7,
      `${q.id}: expected ${value}, actual ${q.choiceValues[q.answer]}`,
    );
    assert.equal(
      q.choiceValues.filter((v) => Math.abs(v - value) < 1e-7).length,
      1,
      q.id,
    );
  }
});
test("原創紀錄可與舊版考古紀錄分開計算，GPT提問不冒稱官方答案", () => {
  const history = [
    { id: "114-law-01", correct: true },
    { id: bank[0].id, correct: false },
    { id: bank[1].id, questionSource: "original", correct: true },
  ];
  assert.equal(stats(history.filter((a) => !isOriginalAttempt(a))).total, 1);
  assert.equal(stats(history.filter(isOriginalAttempt)).total, 2);
  assert.equal(stats(history.filter(isOriginalAttempt)).accuracy, 50);
  const prompt = buildGptPrompt(bank[0], bank[0].answer);
  assert.match(prompt, /AI 原創模擬題/);
  assert.match(prompt, /草稿參考答案（非官方）/);
  assert.doesNotMatch(prompt, /【官方答案／給分組合】/);
});
