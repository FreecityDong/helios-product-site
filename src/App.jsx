import { useEffect, useState } from 'react'
import './App.css'

const routes = [
  { path: 'overview', label: 'Overview', title: 'Helios' },
  { path: 'problem', label: 'Problem', title: 'Problem' },
  { path: 'solution', label: 'Solution', title: 'Solution' },
  { path: 'demo', label: 'Demo', title: 'Demo' },
  { path: 'technology', label: 'Technology', title: 'Technology' },
  { path: 'difference', label: 'Difference', title: 'Difference' },
  { path: 'impact', label: 'Impact', title: 'Impact' },
  { path: 'progress', label: 'Progress', title: 'Progress' },
  { path: 'team', label: 'Team', title: 'Team' },
]

const problemCards = [
  {
    title: '移动时，长描述反而会打扰判断',
    text: '用户正在走路时，最需要的是前方是否有关键风险、风险在哪个方向、是否需要立即停下或避让。',
    note: '移动场景需要短、快、优先级明确的安全提醒。',
  },
  {
    title: '停下后，用户需要先建立方向感',
    text: '用户停下、转身或进入陌生空间时，需要先知道当前环境主题、通道方向和明显风险。',
    note: '静止场景需要先简后详，而不是一次性说完。',
  },
  {
    title: '找物不是描述画面，而是完成任务',
    text: '当用户想找钥匙、手机或门禁卡时，系统需要理解目标物，并在后续感知中持续关注它。',
    note: '任务场景需要从识别结果走向任务闭环。',
  },
]

const solutionCards = [
  {
    label: '用户移动中',
    title: '实时安全链路',
    text: '系统优先运行实时检测和风险判断，只播报与行动安全直接相关的信息。',
    points: ['本地实时检测', '风险等级判断', '方位与距离提示', '高优先级打断'],
    quote: '正前方 1 米大型障碍，禁止通行。',
  },
  {
    label: '用户停下或转身',
    title: '静止环境链路',
    text: '系统先给出简洁结果，帮助用户快速建立方向感；用户继续停留时再补充细节。',
    points: ['静止触发', '环境主题识别', '简洁结果', '详细结果'],
    quote: '当前位于人行道，前方为马路通行口，左侧有路沿落差。',
  },
  {
    label: '用户主动发起任务',
    title: '语音任务链路',
    text: '用户长按语音发起找物或场景分析，系统识别意图并完成任务反馈。',
    points: ['长按语音输入', '意图识别', '目标物提取', '任务取消与超时'],
    quote: '钥匙位于右前方地面 1.5 米处，前方无障碍物。',
  },
]

const demoSteps = [
  ['1. 多源输入', '摄像头画面、运动状态和语音指令进入系统。'],
  ['2. 情境判断', '系统判断用户处于移动、静止还是任务执行中。'],
  ['3. 状态机调度', '安全风险始终优先于普通环境描述和找物结果。'],
  ['4. 语音与界面反馈', '系统通过语音播报和 App 状态栏反馈当前结果。'],
]

const techLayers = [
  ['感知层', 'RGB 摄像头、深度信息、IMU、麦克风'],
  ['理解层', 'YOLO 实时检测、云端视觉理解、语音意图解析'],
  ['决策层', '状态机、风险等级、播报优先级、冷却时间'],
  ['反馈层', '语音输出、界面状态、任务日志、异常恢复'],
]

const progressGroups = [
  {
    title: '已完成',
    items: ['手机 App 核心流程闭环', '实时检测与风险提示', '静止触发环境识别', '语音任务与取消'],
  },
  {
    title: '正在推进',
    items: ['多场景测试与参数调优', 'YOLO 检测结果结构化', '语音播报话术优化', '测试日志与问题记录'],
  },
  {
    title: '下一步',
    items: ['推进胸带设备外观与佩戴验证', '测试双设备协同感知', '建立真实场景测试集', '准备比赛现场 Demo'],
  },
]

const comparisonRows = [
  ['用户拍照后等待结果', '系统持续判断用户状态'],
  ['输出一段固定描述', '根据移动、停留、任务分层输出'],
  ['识别到什么说什么', '只在关键时刻说重要信息'],
  ['单个功能点独立运行', '安全、环境和找物统一调度'],
  ['被动回答用户', '支持语音任务闭环'],
]

function getRouteFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, '')
  return routes.some((route) => route.path === hash) ? hash : 'overview'
}

function useHashRoute() {
  const [route, setRoute] = useState(getRouteFromHash)

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRouteFromHash())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return route
}

function PhoneMockup() {
  return (
    <div className="phone" aria-label="Helios App interface mockup">
      <div className="phoneTop">
        <span>Helios</span>
        <span>Active</span>
      </div>
      <div className="statusPanel">
        <span className="statusDot"></span>
        <div>
          <strong>Moving</strong>
          <p>Safety link is prioritized</p>
        </div>
      </div>
      <div className="cameraView">
        <div className="pathLine"></div>
        <div className="riskBox">Risk</div>
        <div className="objectBox">Door</div>
        <div className="depthMarks">
          <span>0.8m</span>
          <span>1.5m</span>
          <span>3.0m</span>
        </div>
      </div>
      <div className="voiceCard">
        <span>Voice output</span>
        <strong>正前方 1 米大型障碍，禁止通行。</strong>
      </div>
      <div className="taskRow">
        <span>Still</span>
        <span>Task</span>
        <span>Cancel</span>
      </div>
    </div>
  )
}

function WearableMockup() {
  return (
    <div className="wearable" aria-label="Chest wearable concept mockup">
      <div className="strap strapLeft"></div>
      <div className="strap strapRight"></div>
      <div className="deviceBody">
        <div className="lens"></div>
        <div className="sensorLine"></div>
        <span>Chest view</span>
      </div>
    </div>
  )
}

function Header({ activeRoute }) {
  return (
    <header className="topbar">
      <a className="brand" href="#/overview" aria-label="Helios home">
        <span className="brandMark">H</span>
        <span>Helios</span>
      </a>
      <nav className="navLinks" aria-label="Primary navigation">
        {routes.slice(1).map((route) => (
          <a className={activeRoute === route.path ? 'active' : ''} href={`#/${route.path}`} key={route.path}>
            {route.label}
          </a>
        ))}
      </nav>
      <a className="navCta" href="#/solution">
        查看方案
      </a>
    </header>
  )
}

function PageHero({ eyebrow, title, text, action }) {
  return (
    <section className="pageHero">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{text}</p>
      {action ? (
        <a className="primaryButton" href={action.href}>
          {action.label}
        </a>
      ) : null}
    </section>
  )
}

function OverviewPage() {
  return (
    <>
      <section className="heroSection">
        <div className="heroContent">
          <p className="eyebrow">情境感知型无障碍辅助系统</p>
          <h1>Helios 面向视障人群的情境感知型安全辅助系统</h1>
          <p className="heroLead">
            Helios 在用户移动、停留和找物时判断当前情境，用低干扰语音提示提供关键安全提醒、环境理解和任务辅助。
          </p>
          <p className="heroValue">
            它不追求把所有画面内容都说出来，而是判断用户此刻最需要听到什么、什么时候该说、该说到什么程度。
          </p>
          <div className="heroActions">
            <a className="primaryButton" href="#/solution">
              查看产品方案
            </a>
            <a className="secondaryButton" href="#/technology">
              了解技术路线
            </a>
          </div>
          <div className="boundaryNote">
            第一版不做完整导航，不替代盲杖。Helios 专注验证低干扰情境辅助流程。
          </div>
        </div>

        <div className="heroVisual" aria-label="Helios product concept visualization">
          <div className="visualGrid">
            <PhoneMockup />
            <WearableMockup />
            <div className="stateTags">
              <div>
                <strong>移动中</strong>
                <span>优先播报关键风险</span>
              </div>
              <div>
                <strong>停下后</strong>
                <span>先简后详理解环境</span>
              </div>
              <div>
                <strong>有任务</strong>
                <span>语音找物与场景分析</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section overviewLinks">
        <div className="sectionHeader">
          <p className="eyebrow">Overview</p>
          <h2>网站按评审理解路径拆成独立页面</h2>
          <p>每个页面回答一个核心问题，便于比赛展示时按评委关注点快速跳转。</p>
        </div>
        <div className="cardGrid three">
          {routes.slice(1).map((route) => (
            <a className="infoCard linkCard" href={`#/${route.path}`} key={route.path}>
              <h3>{route.label}</h3>
              <span>进入 {route.title} 页面</span>
            </a>
          ))}
        </div>
      </section>
    </>
  )
}

function ProblemPage() {
  return (
    <>
      <PageHero
        eyebrow="Problem"
        title="视障用户真正需要的，不只是“看见物体”"
        text="在真实行动中，困难往往来自信息时机、信息粒度和任务切换，而不只是单次识别结果。"
        action={{ label: '查看解决方案', href: '#/solution' }}
      />
      <section className="section">
        <div className="cardGrid three">
          {problemCards.map((card) => (
            <article className="infoCard" key={card.title}>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <span>{card.note}</span>
            </article>
          ))}
        </div>
        <div className="boundaryBlock neutralBlock">
          现有方案常依赖单次拍照、固定粒度输出或人工协助。Helios 关注的是连续场景中的状态判断、信息优先级和语音任务闭环。
        </div>
      </section>
    </>
  )
}

function SolutionPage() {
  return (
    <>
      <PageHero
        eyebrow="Solution"
        title="三条能力链路，由一个状态机统一调度"
        text="Helios 将移动安全、静止环境理解和语音任务放入同一个辅助流程中，让系统根据用户状态选择合适的输出方式。"
        action={{ label: '查看 Demo', href: '#/demo' }}
      />
      <section className="section splitSection">
        <div className="sectionHeader narrow">
          <p className="eyebrow">State Machine</p>
          <h2>统一调度，避免多路播报冲突</h2>
          <p>系统会判断当前是移动、静止还是任务执行中，再决定是否触发识别、是否允许打断、是否进入冷却时间。</p>
        </div>
        <div className="solutionStack">
          {solutionCards.map((card) => (
            <article className="solutionCard" key={card.title}>
              <div>
                <span className="miniLabel">{card.label}</span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
              <ul>
                {card.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <blockquote>{card.quote}</blockquote>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

function DemoPage() {
  return (
    <>
      <PageHero
        eyebrow="Product Demo"
        title="从用户状态到语音反馈的完整闭环"
        text="第一版 Demo 重点展示 Helios 如何接收输入、判断情境、调度能力，并把结果转化为清晰的语音和界面反馈。"
        action={{ label: '查看技术架构', href: '#/technology' }}
      />
      <section className="section demoSection">
        <div className="demoLayout">
          <div className="flowBoard">
            {demoSteps.map(([title, text], index) => (
              <article className="flowStep" key={title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="demoConsole">
            <div className="consoleHeader">
              <span>state-machine.log</span>
              <span>live mock</span>
            </div>
            <pre>{`input: camera + imu + voice
state: moving
priority: safety
output: 正前方 1 米大型障碍

event: user_still
state: still_analyzing
output: 当前位于人行道

event: find_object(keys)
state: task_running
output: 右前方地面发现钥匙`}</pre>
          </div>
        </div>
      </section>
    </>
  )
}

function TechnologyPage() {
  return (
    <section className="section techSection pageTechSection">
      <div className="sectionHeader">
        <p className="eyebrow">Technology</p>
        <h1>端侧实时 + 云端增强 + 可穿戴协同</h1>
        <p>Helios 的技术重点不是堆叠模型，而是把不同感知、理解和反馈能力组织成稳定、可控、可解释的辅助流程。</p>
      </div>
      <div className="techLayout">
        <div className="architecture">
          <div>多源输入</div>
          <div>情境判断</div>
          <div>状态机协调器</div>
          <div className="branchRow">
            <span>实时安全链路</span>
            <span>静止环境链路</span>
            <span>语音任务链路</span>
          </div>
          <div>统一播报调度</div>
          <div>语音输出 + 界面状态反馈</div>
        </div>
        <div className="techCards">
          {techLayers.map(([title, text]) => (
            <article className="techCard" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function DifferencePage() {
  return (
    <>
      <PageHero
        eyebrow="Difference"
        title="Helios 与普通识别工具的不同"
        text="Helios 不只是回答“画面里有什么”，而是围绕用户行动过程判断“现在最应该提示什么”。"
        action={{ label: '查看应用价值', href: '#/impact' }}
      />
      <section className="section differenceSection">
        <div className="compareTable" role="table" aria-label="Comparison between common recognition tools and Helios">
          <div className="tableHead" role="row">
            <span role="columnheader">普通识别工具</span>
            <span role="columnheader">Helios</span>
          </div>
          {comparisonRows.map(([left, right]) => (
            <div className="tableRow" role="row" key={left}>
              <span role="cell">{left}</span>
              <span role="cell">{right}</span>
            </div>
          ))}
        </div>
        <div className="boundaryBlock neutralBlock">
          Helios 的核心价值不是让系统说得更多，而是让系统更懂何时该说、该说什么、该怎么说。
        </div>
      </section>
    </>
  )
}

function ImpactPage() {
  return (
    <section className="section impactSection pageImpactSection">
      <div className="impactPanel">
        <p className="eyebrow">Impact</p>
        <h1>帮助用户更安全地移动，更轻松地理解环境</h1>
        <p>
          Helios 面向的是视障用户在真实公共空间中的局部行动判断，而不是替代所有辅助工具。未来可探索校园、医院、商场、交通枢纽等公共空间中的无障碍辅助场景。
        </p>
        <a className="primaryButton" href="#/progress">
          查看当前进展
        </a>
      </div>
      <div className="impactItems">
        <article>
          <h3>更安全地移动</h3>
          <p>优先提醒关键风险，减少临时障碍和动态变化带来的判断压力。</p>
        </article>
        <article>
          <h3>更快理解环境</h3>
          <p>先给出环境重点，再根据需要补充细节，帮助用户建立方向感。</p>
        </article>
        <article>
          <h3>更主动完成任务</h3>
          <p>通过语音找物和场景分析，让用户从被动听描述转向主动发起任务。</p>
        </article>
      </div>
    </section>
  )
}

function ProgressPage() {
  return (
    <>
      <PageHero
        eyebrow="Progress"
        title="当前进展与下一步计划"
        text="Helios 已完成手机 App 核心流程闭环，下一阶段将重点推进稳定性验证、胸带设备形态和真实场景测试。"
        action={{ label: '查看团队信息', href: '#/team' }}
      />
      <section className="section">
        <div className="cardGrid three">
          {progressGroups.map((group) => (
            <article className="infoCard progressCard" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="boundaryBlock">
          第一版不做完整 GPS 导航，不替代盲杖，不承诺全品类物体识别，也不进行全景环境录制和复杂空间建模。
        </div>
      </section>
    </>
  )
}

function TeamPage() {
  return (
    <section className="teamSection pageTeamSection">
      <div>
        <p className="eyebrow">Team</p>
        <h1>Built for accessible independence</h1>
        <p>
          Helios 希望让辅助系统更自然地融入行动过程，帮助视障用户更安全地移动、更快理解环境，并更主动地完成具体任务。
        </p>
      </div>
      <div className="teamDetails">
        <div>
          <strong>项目分工</strong>
          <span>产品设计 / App 开发 / 视觉识别 / 硬件验证 / 测试记录 / 比赛展示</span>
        </div>
        <div>
          <strong>联系方式</strong>
          <span>待补充邮箱、电话或项目展示二维码</span>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="siteFooter">
      <div className="footerBrand">
        <a className="brand" href="#/overview" aria-label="Helios home">
          <span className="brandMark">H</span>
          <span>Helios</span>
        </a>
        <p>不试图描述一切，而是帮助用户听见真正重要的信息。</p>
      </div>
      <nav className="footerNav" aria-label="Footer navigation">
        {routes.map((route) => (
          <a href={`#/${route.path}`} key={route.path}>
            {route.label}
          </a>
        ))}
      </nav>
      <div className="footerNote">
        <strong>第一版边界</strong>
        <span>不做完整导航，不替代盲杖，不承诺全品类识别。当前重点是验证低干扰情境辅助流程。</span>
      </div>
    </footer>
  )
}

const pages = {
  overview: <OverviewPage />,
  problem: <ProblemPage />,
  solution: <SolutionPage />,
  demo: <DemoPage />,
  technology: <TechnologyPage />,
  difference: <DifferencePage />,
  impact: <ImpactPage />,
  progress: <ProgressPage />,
  team: <TeamPage />,
}

function App() {
  const activeRoute = useHashRoute()

  return (
    <div className="siteShell">
      <Header activeRoute={activeRoute} />
      <main className="pageMain">{pages[activeRoute]}</main>
      <Footer />
    </div>
  )
}

export default App
