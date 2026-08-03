import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Play } from "lucide-react";

const xrayImage = "/assets/images/spine/lumbar-xray-demo-deidentified.png";
const mriImage = "/assets/images/spine/mri-muscle-fat.png";
const deviceImage = "/assets/images/spine/lxh-wb101d-device.png";

const reveal = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
} as const;

export function PitchDeck() {
  return (
    <main className="launch">
      <header className="launch-nav">
        <a href="#top" className="launch-brand">LENS<span>®</span></a>
        <div className="launch-nav__center"><a href="#intelligence">智能评估</a><a href="#therapy">闭环干预</a><a href="#vision">关于 LENS</a></div>
        <button className="launch-nav__button">查看演示 <ArrowUpRight size={15} /></button>
      </header>

      <section className="launch-hero" id="top">
        <motion.div className="launch-hero__copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          <p className="launch-kicker">LENS SPINAL HEALTH INTELLIGENCE</p>
          <h1>重写脊柱健康<br /><span>的时间尺度。</span></h1>
          <p className="launch-hero__description">让退变被更早看见，让干预始终恰好发生。</p>
          <a href="#intelligence" className="launch-link">向下探索 <ArrowDown size={15} /></a>
        </motion.div>
        <motion.div className="launch-hero__object" initial={{ opacity: 0, scale: 0.92, y: 36 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}>
          <div className="hero-halo" /><img src={deviceImage} alt="LENS 连接的智能治疗设备" />
        </motion.div>
        <div className="launch-hero__caption"><span>CONNECTED CARE</span><i /> <span>2026</span></div>
      </section>

      <section className="statement">
        <motion.p {...reveal}>脊柱退变，<br />不该等到疼痛才被发现。</motion.p>
        <motion.div className="statement__side" {...reveal}>LENS 将影像、肌肉、骨量和生活方式的变化，连接成一个持续进化的个体健康模型。</motion.div>
      </section>

      <section className="intelligence-section" id="intelligence">
        <motion.div className="section-intro" {...reveal}><p className="launch-kicker">01 / INTELLIGENCE</p><h2>看见，<br />比看懂更早一步。</h2><p>不是把检查结果堆在一起，而是让每一次影像都成为理解身体变化的线索。</p></motion.div>
        <motion.figure className="xray-showcase" {...reveal}><div className="xray-showcase__mat"><img src={xrayImage} alt="经脱敏处理的腰椎正侧位 X 线图" /></div><figcaption>结构信号 / X-RAY</figcaption></motion.figure>
      </section>

      <section className="feature feature--dark">
        <motion.div className="feature__copy" {...reveal}><p className="launch-kicker">02 / DEEP PHENOTYPING</p><h2>看见影像之外<br /><span>真正驱动退变的因素。</span></h2><p>椎旁肌、椎间盘、骨量与功能表现，不再各自孤立。它们共同指向同一个更早、更可行动的答案。</p><a href="#therapy" className="launch-link launch-link--light">了解闭环干预 <ArrowDown size={15} /></a></motion.div>
        <motion.div className="feature__image" {...reveal}><img src={mriImage} alt="椎旁肌影像分析示意" /><div className="feature__index"><small>PARASPINAL MUSCLE</small><b>31<sup>%</sup></b><span>脂肪浸润信号</span></div></motion.div>
      </section>

      <section className="therapy" id="therapy">
        <motion.div className="therapy__headline" {...reveal}><p className="launch-kicker">03 / CLOSED-LOOP CARE</p><h2>从看见问题，<br />到改变未来。</h2></motion.div>
        <motion.div className="therapy__sequence" {...reveal}><Step index="01" title="识别" text="捕获多模态健康信号" /><Step index="02" title="理解" text="形成可解释的个体表型" /><Step index="03" title="行动" text="连接设备、方案与人" /><Step index="04" title="进化" text="让每一次反馈改善下一次决策" /></motion.div>
      </section>

      <section className="product-stage">
        <motion.div className="product-stage__copy" {...reveal}><p className="launch-kicker">CONNECTED THERAPY</p><h2>每一次治疗，<br /><span>都留下进步的证据。</span></h2><p>院内设备、专业方案与长期随访，被连接进同一个连续的健康旅程。</p><button><Play size={13} fill="currentColor" /> 探索设备生态</button></motion.div>
        <motion.img {...reveal} src={deviceImage} alt="LXH-WB101D 穴位微波刺激设备" />
        <div className="product-stage__note">LXH-WB101D / TREATMENT DEVICE CONNECTED</div>
      </section>

      <section className="vision" id="vision"><motion.div {...reveal}><p className="launch-kicker">LENS / 2026</p><h2>更长的人生，<br /><span>应该从更早的健康开始。</span></h2><a className="vision__button" href="#top">回到开始 <ArrowUpRight size={16} /></a></motion.div></section>
      <footer className="launch-footer"><span>© 2026 LENS HEALTH TECHNOLOGY</span><span>PRIVATE PRODUCT PRESENTATION</span></footer>
    </main>
  );
}

function Step({ index, title, text }: { index: string; title: string; text: string }) { return <article><span>{index}</span><h3>{title}</h3><p>{text}</p></article>; }
