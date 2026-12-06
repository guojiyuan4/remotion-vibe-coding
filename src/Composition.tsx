import React from "react";
import { AbsoluteFill, Composition, Easing, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";

type Props = { title: string };

const BG = "#070812";
const PANEL = "rgba(255,255,255,0.08)";
const LINE = "rgba(255,255,255,0.16)";
const TEXT = "#f7f7ff";
const MUTED = "#b9bdd6";
const CYAN = "#56e6ff";
const LIME = "#b6ff5e";
const PINK = "#ff6bd6";
const AMBER = "#ffd166";

const ease = Easing.bezier(0.16, 1, 0.3, 1);

const fadeUp = (frame: number, start: number, dur = 18) => ({
  opacity: interpolate(frame, [start, start + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease }),
  translate: interpolate(frame, [start, start + dur], ["0px 42px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease }),
});

const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 540], [0, 120], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at ${18 + drift / 8}% 12%, rgba(86,230,255,0.28), transparent 34%), radial-gradient(circle at 86% 82%, rgba(255,107,214,0.22), transparent 36%), linear-gradient(160deg, #070812 0%, #10142b 52%, #05060d 100%)` }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.16, backgroundImage: "linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px)", backgroundSize: "72px 72px", translate: `${-drift / 3}px ${drift / 5}px` }} />
    </AbsoluteFill>
  );
};

const Header: React.FC<{ kicker: string; title: string; sub?: string }> = ({ kicker, title, sub }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", top: 92, left: 72, right: 72 }}>
      <div style={{ ...fadeUp(frame, 0), color: CYAN, fontSize: 34, fontWeight: 800, letterSpacing: 4 }}>{kicker}</div>
      <div style={{ ...fadeUp(frame, 8), marginTop: 18, color: TEXT, fontSize: 86, lineHeight: 1.04, fontWeight: 900 }}>{title}</div>
      {sub ? <div style={{ ...fadeUp(frame, 18), marginTop: 24, color: MUTED, fontSize: 38, lineHeight: 1.35 }}>{sub}</div> : null}
    </div>
  );
};

const Chip: React.FC<{ children: React.ReactNode; color: string; delay: number }> = ({ children, color, delay }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ ...fadeUp(frame, delay), display: "inline-flex", alignItems: "center", gap: 14, padding: "16px 24px", borderRadius: 999, border: `2px solid ${color}`, color, fontSize: 34, fontWeight: 800, background: "rgba(0,0,0,0.22)" }}>
      <span style={{ width: 14, height: 14, borderRadius: 999, background: color }} />
      {children}
    </div>
  );
};

const TitleScene: React.FC<{ title: string }> = ({ title }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pulse = interpolate(frame % (2 * fps), [0, fps, 2 * fps], [0.96, 1.04, 0.96], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <Header kicker="VIBE CODING" title={title} sub="最近最火的，不是“让 AI 写代码”，而是让 Agent 把活干完。" />
      <div style={{ position: "absolute", left: 72, right: 72, top: 760, display: "flex", flexWrap: "wrap", gap: 22 }}>
        <Chip color={CYAN} delay={24}>自然语言下单</Chip>
        <Chip color={LIME} delay={34}>Agent 执行</Chip>
        <Chip color={PINK} delay={44}>自动验证</Chip>
        <Chip color={AMBER} delay={54}>持续迭代</Chip>
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, bottom: 190, padding: 42, borderRadius: 36, background: PANEL, border: `2px solid ${LINE}`, scale: pulse }}>
        <div style={{ color: MUTED, fontSize: 30, marginBottom: 18 }}>一句话版本</div>
        <div style={{ color: TEXT, fontSize: 52, lineHeight: 1.28, fontWeight: 850 }}>说清目标，AI 负责生成、修改、运行和检查。</div>
      </div>
    </AbsoluteFill>
  );
};

const Card: React.FC<{ no: string; title: string; body: string; color: string; delay: number }> = ({ no, title, body, color, delay }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ ...fadeUp(frame, delay), padding: 36, borderRadius: 34, background: PANEL, border: `2px solid ${LINE}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <div style={{ width: 76, height: 76, borderRadius: 24, display: "grid", placeItems: "center", background: color, color: "#080914", fontSize: 36, fontWeight: 950 }}>{no}</div>
        <div style={{ color: TEXT, fontSize: 48, fontWeight: 900 }}>{title}</div>
      </div>
      <div style={{ marginTop: 22, color: MUTED, fontSize: 35, lineHeight: 1.38 }}>{body}</div>
    </div>
  );
};

const TrendsScene: React.FC = () => (
  <AbsoluteFill>
    <Header kicker="最近在火什么" title="四个关键词" sub="从工具热，变成工作流热。" />
    <div style={{ position: "absolute", left: 72, right: 72, top: 620, display: "grid", gap: 26 }}>
      <Card no="1" title="Agent Skills" body="把经验做成可复用技能包，Agent 不再每次从零摸索。" color={CYAN} delay={8} />
      <Card no="2" title="Harness" body="给 Agent 配运行环境、工具和边界，让它能稳定干长任务。" color={LIME} delay={20} />
      <Card no="3" title="Security Audit" body="代码生成越快，安全审查越要自动化、常态化。" color={PINK} delay={32} />
      <Card no="4" title="Loop 协作" body="多个 Agent 互相 review、修正、再执行，形成闭环。" color={AMBER} delay={44} />
    </div>
  </AbsoluteFill>
);

const FlowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const steps = ["说目标", "拆任务", "写代码", "跑测试", "看结果", "再迭代"];
  return (
    <AbsoluteFill>
      <Header kicker="正确打开方式" title="别只催代码" sub="把验收标准一起交给 Agent。" />
      <div style={{ position: "absolute", left: 92, right: 92, top: 650, display: "grid", gap: 24 }}>
        {steps.map((s, i) => (
          <div key={s} style={{ ...fadeUp(frame, 8 + i * 10), display: "flex", alignItems: "center", gap: 26, padding: "26px 32px", borderRadius: 30, background: i % 2 ? "rgba(86,230,255,0.12)" : PANEL, border: `2px solid ${LINE}` }}>
            <div style={{ color: i % 2 ? CYAN : LIME, fontSize: 40, fontWeight: 950 }}>{String(i + 1).padStart(2, "0")}</div>
            <div style={{ color: TEXT, fontSize: 46, fontWeight: 850 }}>{s}</div>
            <div style={{ marginLeft: "auto", color: MUTED, fontSize: 34 }}>{i < steps.length - 1 ? "→" : "✓"}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, bottom: 170, color: TEXT, fontSize: 44, lineHeight: 1.3, fontWeight: 850 }}>关键不是 prompt 多长，而是目标、边界、验证够不够清楚。</div>
    </AbsoluteFill>
  );
};

const EndScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Header kicker="结论" title="Vibe Coding 的核心" sub="不是少写代码，而是把开发变成可验证的协作。" />
      <div style={{ position: "absolute", left: 72, right: 72, top: 720, padding: 46, borderRadius: 38, background: "rgba(182,255,94,0.12)", border: `2px solid ${LIME}` }}>
        <div style={{ ...fadeUp(frame, 10), color: LIME, fontSize: 36, fontWeight: 900, marginBottom: 20 }}>记住这句</div>
        <div style={{ ...fadeUp(frame, 20), color: TEXT, fontSize: 58, lineHeight: 1.25, fontWeight: 950 }}>人定方向，Agent 跑闭环，测试说了算。</div>
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, bottom: 170, color: MUTED, fontSize: 32, lineHeight: 1.4 }}>Remotion 示例 · Vibe Coding 知识大赏</div>
    </AbsoluteFill>
  );
};

export const VibeCodingVideo: React.FC<Props> = ({ title }) => (
  <AbsoluteFill style={{ background: BG, fontFamily: "Arial, 'Noto Sans CJK SC', 'Microsoft YaHei', sans-serif" }}>
    <Background />
    <Sequence from={0} durationInFrames={150}><TitleScene title={title} /></Sequence>
    <Sequence from={150} durationInFrames={150}><TrendsScene /></Sequence>
    <Sequence from={300} durationInFrames={150}><FlowScene /></Sequence>
    <Sequence from={450} durationInFrames={90}><EndScene /></Sequence>
  </AbsoluteFill>
);

export const MyComposition = () => (
  <Composition
    id="VibeCoding"
    component={VibeCodingVideo}
    durationInFrames={540}
    fps={30}
    width={1080}
    height={1920}
    defaultProps={{ title: "知识大赏" }}
  />
);
