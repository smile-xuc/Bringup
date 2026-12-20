// Public-source facts are pinned; prices and schedules are editable planning assumptions.
export const REVIEW_DATE = '2026-12-21';
const source = (repo, commit, path, title) => ({title, url:'https://github.com/'+repo+'/blob/'+commit+'/'+path, commit});
const extSource = (url, title, tag) => ({title, url, commit: tag});
export const POSITION = {
  reference: {label:'开发者参考实现', note:'仅描述本仓这份百炼示例代码的交付范围；所属品类与上游项目的商业化定位分别判断，实际调用与实机验证状态另列。', cls:'accent'},
  design: {label:'动手组装教程', note:'基于已核验的公开开源硬件与固件仓库整理分步复刻路线、BOM 预算与验收清单；上游许可与本仓实机验证状态分别说明。', cls:'accent'},
  unassessed: {label:'未评估', note:'尚未评估该具体实现的交付范围；不能从所属品类、代码许可或本仓验证状态推断其商业化定位。', cls:'warn'},
};
const referenceIds = new Set([
  '01-ipc.bailian','02-ai-glasses.bailian','03-toys-companion.bailian',
  '04-agent-hardware.bailian','05-desktop-pet.bailian','06-ai-earphone.bailian',
  '07-recorder.bailian','08-smart-watch.bailian','09-embodied.bailian',
]);
export const referencePosition = solution => referenceIds.has(solution?.id) ? POSITION.reference : POSITION.unassessed;
export const PROJECTS = [
  {
    id:'hachimodock',
    title:'HachimoDock（哈基米机）· 桌面 AI 伴侣',
    featured:true,
    tag:'小米团队开源 · 热门 DIY',
    difficulty:'入门友好',
    duration:'1 个周末',
    chip:'ESP32-P4 · 2.8" MIPI-DSI',
    stepSummary:'5 步：核对屏型打壳 → 接 22-pin 异向排线 → 刷 R367 固件 → 连桌面端 → 联调 Agent',
    category:'05-desktop-pet',
    scene:'05-desktop-pet.bailian',
    variant:'default',
    demoLabel:'先体验桌面宠物网页 Demo',
    demoHref:'#/live/pet',
    summary:'约 ¥150–265 自己组装一台带 2.8 寸屏、实体按键与摇杆的桌面 AI 伴侣：实时同步 Claude Code / Codex 等最多 3 个 Agent 状态，支持语音写草稿、局域网配对与蓝牙快捷键。',
    assessment:{
      upstream:'小米 AI 创客团队开源的桌面 AI 伴侣与 Agent 状态控制台，已公开完整立创开源硬件、3D 外壳模型、ESP32-P4 预编译固件（R367）与跨平台桌面客户端（v0.1.328）。',
      combination:'本项目为非商业源码可用（HachimoDock Project License v1.0），适合个人 DIY、学习研究与桌面自用；如用于商业销售、捆绑集成或预装，须先取得版权方书面授权。',
      delivery:'本仓已核对官方仓库（2026-12-18 提交）并整理分步组装路线、避坑提示与 BOM 预算；网页端提供演练与桌宠模拟，硬件焊接与刷机需按立创原工程自行操作。',
    },
    license:'HachimoDock Project License v1.0（非商业源码可用，禁止未经书面授权的商业销售与集成）',
    licenseNote:'允许个人非商业复刻、学习修改、分享非商业小组件以及个人办公桌自用；禁止在未获书面许可前直接商业化售卖整机或套件。立创开源工程与第三方板卡驱动另行遵循各自声明。',
    sources:[
      source('ai-maker-lab/HachimoDock','c3bac589d2981c468a1046c958c8c054c06d3883','README.md','官方仓库说明、支持 Agent 与刷机步骤'),
      source('ai-maker-lab/HachimoDock','c3bac589d2981c468a1046c958c8c054c06d3883','LICENSE','HachimoDock Project License v1.0（非商业源码可用）'),
      extSource('https://oshwhub.com/eda_gqvzlprk/project_cnbmkbjc#3-%E7%A1%AC%E4%BB%B6%E5%A4%8D%E5%88%BB','立创开源硬件主工程：原理图、BOM 与硬件复刻说明','OSHWHub'),
      extSource('https://oshwhub.com/team_dklrqqse/project_zzmhvogr','立创开源扩展工程：替代屏幕、转接板与 3MF 外壳','OSHWHub'),
      extSource('https://github.com/ai-maker-lab/HachimoDock/releases','GitHub Releases：固件 R367（WiFi6 / Pico）与桌面客户端 v0.1.328','Releases'),
    ],
    board:'ESP32-P4-WIFI6 开发板（RISC-V 双核 400 MHz，32 MB Flash / 32 MB PSRAM，支持局域网与蓝牙快捷键；另有仅 USB 的 Pico 版）+ 2.8 寸 480×640 MIPI-DSI 屏与转接板 + 22-pin 0.5 mm 异向 FPC 排线 + 3 机械键与 4 向摇杆。',
    bom:[
      ['ESP32-P4-WIFI6 开发板（32 MB PSRAM / Flash）',65,110],
      ['2.8 寸 MIPI-DSI 屏 + 屏幕转接板',45,85],
      ['22-pin 0.5 mm 异向 FPC 排线、按键与 4 向摇杆',15,30],
      ['3D 打印外壳（按实际屏幕版本匹配 3MF）',12,25],
      ['支持数据传输的 USB-C 线',8,15],
    ],
    chain:['ESP32-P4 驱动 2.8 寸 MIPI-DSI 屏','板载麦克风＋3 按键＋4 向摇杆','USB / 局域网连接 PC 桌面端（HachimiDock）','实时监听 Claude Code / Codex 等 Agent 状态','语音转文字写入输入框草稿（不自动发送）','26 个内置 PetUI 小组件＋蓝牙快捷键模式'],
    tutorialSteps:[
      {
        title:'核对板型与屏幕版本，备齐物料并打印外壳',
        detail:'先在立创开源工程确认要复刻的板型：优先选 ESP32-P4-WIFI6（支持局域网无线连接和蓝牙快捷键）；预算更紧可选仅 USB 的 Pico 版。再按手头 2.8 寸 MIPI-DSI 屏与转接板型号，下载对应的 3MF 外壳文件做 3D 打印。',
        tip:'避坑提醒：不同批次屏幕的转接板孔位与厚度略有差异，先核对立创工程 BOM 再打印外壳，避免装壳返工。',
        links:[
          {label:'立创主工程（硬件复刻）', url:'https://oshwhub.com/eda_gqvzlprk/project_cnbmkbjc#3-%E7%A1%AC%E4%BB%B6%E5%A4%8D%E5%88%BB'},
          {label:'替代屏幕与 3MF 外壳', url:'https://oshwhub.com/team_dklrqqse/project_zzmhvogr'},
        ],
      },
      {
        title:'断电连接 22-pin 异向 FPC 排线，完成按键与装壳',
        detail:'将主板 J0101 与屏幕转接板 J0102 用 22-pin 0.5 mm 异向（反面接触）FPC 排线对接锁紧，再把 3 颗机械按键、4 向按压摇杆与主板固定进外壳。装壳前建议先裸板通电亮屏测试，确认显示方向和按键触发都正常。',
        tip:'关键坑点：排线必须买「22-pin 0.5 mm 异向」而非同向！插拔排线前务必彻底断开 USB 供电，防止烧毁背光或 MIPI 接口。',
      },
      {
        title:'下载并刷入 ESP32-P4 R367 完整固件包',
        detail:'前往官方 Releases 下载匹配板型的最新固件（如 firmware-wifi6-v3 或 pico 对应版本，当前最新基线为 0.7.157-p4-r367 / R367）。用数据线连电脑，按住 BOOT 键上电进入下载模式后刷入完整固件。',
        cmd:'esptool.py --chip esp32p4 write_flash 0x0 hachimodock-r367-full.bin',
        tip:'如电脑识别不到串口，请换一根确认带数据线的 USB-C 线（纯充电线无法识别），并核对固件文件名与板卡版本（WiFi6 vs Pico、v1 vs v3）一致。',
        links:[
          {label:'下载 R367 固件包', url:'https://github.com/ai-maker-lab/HachimoDock/releases'},
        ],
      },
      {
        title:'安装 HachimiDock 桌面客户端并配对开发工具',
        detail:'在 Releases 下载对应系统的桌面客户端（v0.1.328，提供 macOS arm64/x64、Windows x64 与 Ubuntu 24.04 x64 安装包；安装后应用名为 HachimiDock / Pet Manager）。打开客户端连接设备，勾选要监听的本地 Agent（支持 Claude Code、Codex、WorkBuddy、DeepSeek Harness、MiMoCode、OpenClaw，同时最多追踪 3 个）。',
        links:[
          {label:'下载桌面客户端 v0.1.328', url:'https://github.com/ai-maker-lab/HachimoDock/releases'},
        ],
      },
      {
        title:'解锁语音写草稿、无线配对与 26 个桌面小组件',
        detail:'WiFi6 版本可在客户端完成局域网配对后拔线无线使用，并开启蓝牙快捷键模式（默认 Ctrl+C / V / A）。按住硬件语音键说话可把内容直接转成草稿写入对话输入框（不会自动发送），同时可在设备端自由切换番茄钟、城市电台、电脑状态监控等 26 个 PetUI 小组件。',
      },
    ],
    tasks:[
      ['备料与打印',1,1,'按立创 BOM 下单 ESP32-P4 开发板、2.8 寸屏、异向排线与外壳 3D 打印。'],
      ['装配与刷机',1,1,'裸板亮屏测试、刷入 R367 固件、装壳并验证按键与摇杆手感。'],
      ['联调与定制',1,2,'接入 Claude Code / Codex 等 Agent、测试语音草稿、挑选或自写 PetUI 小组件。'],
    ],
    hours:[16,40], serverMonthly:[0,0], tooling:[0,300],
    build:[
      '在立创开源平台确认板卡与 2.8 寸 MIPI-DSI 屏版本，下载对应 3MF 外壳文件；务必准备 22-pin 0.5 mm 异向 FPC 排线。',
      '断电连接 J0101 与 J0102 排线，先裸板通电测试亮屏、旋转显示（640×480 逻辑分辨率）及按键摇杆。',
      '从 GitHub Releases 下载与板卡匹配的 R367 完整固件刷入 ESP32-P4，并安装桌面客户端 v0.1.328。',
      '在客户端绑定正在使用的 Agent 工具并测试状态联动、语音草稿输入与局域网/蓝牙快捷键切换。',
    ],
    acceptance:['2.8 寸屏稳定点亮，640×480 逻辑界面无花屏或闪屏','3 颗实体按键、4 向摇杆及板载麦克风触发灵敏','桌面客户端可实时同步 1–3 个 Agent 的运行/待审批状态','语音输入仅落盘为草稿不误发，WiFi6 无线重连正常'],
    gaps:['本仓网页端未直连实体 ESP32-P4 串口或蓝牙，只能先做桌宠模拟与链路演练','硬件属于个人非商业开源项目，商业化量产须另行获得版权方书面许可并重新评估供应链'],
    sample:['桌面端检测到 Claude Code 正在等待审批（演练）','哈基米机 2.8 寸屏切到「等你拍板」动效并亮灯（演练）','按下语音键口述修改意见 → 写入桌面输入框草稿（演练）','确认发送后屏幕恢复专注陪伴小组件（演练）'],
  },
  {
    id:'xiaozhi-voice',
    title:'小智 · Wi-Fi 语音终端',
    tag:'经典开源语音',
    difficulty:'进阶级',
    duration:'1–2 周',
    chip:'ESP32-S3 · I²S 音频',
    stepSummary:'4 步：选板接麦放 → 编译 ESP-IDF 6.1 → 跑隔离测试后端 → 30 轮对话联调',
    category:'03-toys-companion',
    scene:'03-toys-companion.bailian',
    variant:'default',
    demoLabel:'先体验语音陪伴方案回放',
    demoHref:'#/s/03-toys-companion.bailian/default',
    summary:'从零搭一台能按键或唤醒词聊天的 Wi-Fi 语音硬件：ESP32-S3 编码 Opus 流式上行，经自建服务端串起 ASR → LLM → TTS 再播回扬声器。',
    assessment:{
      upstream:'小智固件已有设备语音与协议能力，MIT 允许商业使用，可作为商业设备的终端基础。',
      combination:'本设计选用的社区后端在固定版本明确提示“请勿在生产环境中使用”；这个限制只作用于该后端组合，产品服务需另行选型与验收。',
      delivery:'本仓已提供参考链路、预算和固定事件演练；尚未烧录设备、连接实际语音服务或完成整机交付。',
    },
    license:'固件 MIT；社区服务端 MIT；ESP-SR 为 ESPRESSIF MIT（限定乐鑫产品）',
    licenseNote:'小智固件 MIT 许可允许商业使用，须保留许可并分别核对 ESP-SR 等组件条件。所选社区后端的生产限制不适用于所有小智项目；产品服务应另行完成鉴权、配额、租户隔离与交付验收。',
    sources:[
      source('78/xiaozhi-esp32','0d576d3d4c049c6f55eaf879725dc23e516511b4','README.md','固件功能、板卡与 IDF 要求'),
      source('78/xiaozhi-esp32','0d576d3d4c049c6f55eaf879725dc23e516511b4','LICENSE','固件 MIT'),
      source('xinnan-tech/xiaozhi-esp32-server','87c6df77b0220ddbd8fc804f984f83f69f3225e5','README.md','社区后端、部署与生产限制'),
      source('xinnan-tech/xiaozhi-esp32-server','87c6df77b0220ddbd8fc804f984f83f69f3225e5','LICENSE','后端 MIT'),
    ],
    board:'ESP32-S3 + PSRAM 开发板；I²S 麦克风、功放和扬声器；GPIO 按具体板型接线。',
    bom:[['S3 + PSRAM 开发板',28,55],['I²S 麦克风',8,16],['I²S 功放',8,15],['扬声器',5,12],['OLED 显示屏',15,30],['5V 电源与 USB 线',12,25],['外壳、按键、线材',23,55]],
    chain:['按键／WakeNet 收音','ESP32-S3 编码 Opus','Wi-Fi + WebSocket／MQTT+UDP','自建后端鉴权／会话','ASR → LLM → TTS','Opus 下行 → 扬声器','请求 ID、用量与故障日志'],
    tutorialSteps:[
      {
        title:'选定 ESP32-S3 板型并接好麦克风、功放与喇叭',
        detail:'优先选用上游已内置配置表的 ESP32-S3 + 8 MB PSRAM 集成板（免杜邦线飞线）；若用分立模块，按所选板型定义连接 I²S 麦克风、功放和扬声器，先单独测试 5V 供电纹波与喇叭声学回声。',
        tip:'避坑提醒：杜邦线裸接 I²S 麦克风与功放极易引入底噪和回声啸叫，原型验证建议直接买现成面包板套件或开源集成底板。',
      },
      {
        title:'准备 ESP-IDF ≥ 6.0.1 环境并编译烧录固件',
        detail:'拉取固定版本的小智固件，使用 ESP-IDF 6.1（上游已不再支持 5.x），在 menuconfig 里选中与实物对应的 Board Type、PSRAM 模式与 Wi-Fi 配网项，编译烧录并打开串口监视器。',
        cmd:'idf.py set-target esp32s3 && idf.py menuconfig && idf.py build flash monitor',
      },
      {
        title:'部署隔离的测试后端，云端 Key 只留服务端',
        detail:'在 2 核 2 GB 测试机按社区后端文档启动隔离实例，把 ASR / LLM / TTS 的 API 凭证配置在服务端环境变量里，绝不要把云端 Key 硬编码烧进 ESP32 固件。',
        tip:'安全与生产边界：社区测试后端仅适合原型联调，面向真实用户上线前须替换或补齐设备鉴权、租户配额和限流。',
      },
      {
        title:'配网联调全链路，实测打断、静音与断网恢复',
        detail:'给开发板配网并指向自建后端地址，连续发起 30 次对话，逐一核对收音、ASR、回复延迟、TTS 播放、按键打断、断网重连与服务端账单日志。',
      },
    ],
    tasks:[
      ['原型',1,2,'固件板型与声学连通；只做按键收音，确认回声与噪声。'],
      ['链路联调',2,4,'自建后端、超时重连、用户 Key、ASR/LLM/TTS 用量记录；核对连续 30 次对话。'],
      ['试制准备',6,10,'PCB/声学/电源迭代、租户鉴权、OTA 回滚、长稳与隐私；需另行评估量产。'],
    ],
    hours:[240,480], serverMonthly:[100,400], tooling:[3000,12000],
    build:[
      '固件按上述固定提交取代码；初始化 ESP-IDF 6.1（上游当前要求 ≥6.0.1，5.x 已不支持）。',
      '选择匹配实物的 S3 板型，核对 PSRAM、音频 GPIO 和电源；idf.py set-target esp32s3 → menuconfig → build flash monitor。',
      '社区后端按固定提交的部署文档使用隔离测试实例；API 方案参考 2 核 2GB。配置服务端模型凭证，不把云 Key 烧进固件。',
      '配网并连接自建端点；分别验证收音、ASR、文本、TTS、回放、停止、断网与重连。',
    ],
    acceptance:['30 次对话的文本/语音/请求 ID 对齐','静音、打断、断网不重复计费重试','声学回声和音量实测','设备身份、OTA 回滚和多租户隔离'],
    gaps:['本仓网页只回放这条实时链路，不能直接建立该设备 WebSocket','尚未烧录或测量这套硬件','社区后端不具备已验证的生产交付条件'],
    sample:['用户按键：“今天几点开会？”','设备上传 Opus（演练）','后端返回示例文本与语音事件（演练）','设备播放并确认结束（演练）'],
  },
  {
    id:'camera-question',
    title:'ESP32 Camera · 拍照问答终端',
    tag:'轻量视觉原型',
    difficulty:'入门友好',
    duration:'1–2 周',
    chip:'ESP32-S3 · OV2640',
    stepSummary:'4 步：核对摄像头引脚 → 单帧捕获 JPEG → 传到「一看即懂」问答 → 升级 HTTPS 网关',
    category:'02-ai-glasses',
    scene:'02-ai-glasses.bailian',
    variant:'default',
    demoLabel:'先体验「一看即懂」网页 Demo',
    demoHref:'#/s/02-ai-glasses.bailian/default',
    summary:'用一块不到百元的 ESP32-S3 摄像头板做出最小拍照问答原型：按键捕获 JPEG，先配合体验中心「一看即懂」验证视觉效果，再升级自有 HTTPS 网关。',
    assessment:{
      upstream:'esp32-camera 具备传感器驱动与 JPEG 捕获能力，Apache-2.0 允许商业使用，可作为摄像设备的软件组件。',
      combination:'驱动之外还需摄像头固件、设备 HTTPS 网关、身份认证与结果回传；组件许可不等于完整设备交付。',
      delivery:'本仓网页已有照片上传与问答入口；本设计尚未采集实机照片，设备固件、网关和功耗验证仍待完成。',
    },
    license:'esp32-camera 驱动 Apache-2.0；选用的固件框架和第三方组件另行核对',
    licenseNote:'驱动具备可评估商用的许可条件，但摄像头固件、云网关、设备认证、照片隐私和镜头授权没有随驱动交付。不能把驱动直接标成完整可售产品。',
    sources:[
      source('espressif/esp32-camera','2bba0d1d57219ddacd18d2c5701927e1884a51d1','README.md','芯片/传感器、PSRAM 与 JPEG 约束'),
      source('espressif/esp32-camera','2bba0d1d57219ddacd18d2c5701927e1884a51d1','LICENSE','Apache-2.0'),
    ],
    board:'ESP32-S3 + PSRAM 摄像头开发板，OV2640；按板卡实际排线与 GPIO 配置。',
    bom:[['S3 PSRAM 摄像头板 + OV2640',50,110],['5V 电源与 USB 线',12,25],['按键、状态 LED 与外壳',12,30]],
    chain:['按键拍照','OV2640 → PSRAM JPEG','开发阶段导出 JPEG 文件','一看即懂上传＋问题','官方模型回答／可选播报','文字导出、请求 ID 与用量','产品化：设备 HTTPS 网关＋鉴权／重试'],
    tutorialSteps:[
      {
        title:'选购带 PSRAM 的 ESP32-S3 摄像头板并核对引脚',
        detail:'选用 ESP32-S3 + PSRAM + OV2640 开发板（如常见的 S3-CAM 模组）。先对照板卡原理图核对 D0–D7、XCLK、SIOD/SIOC 与 PWDN 引脚映射，切勿直接套用 ESP32-WROVER 老引脚。',
        tip:'避坑提醒：未开启 PSRAM 或帧缓冲配置过大时，拍照极易直接触发看门狗重启或内存溢出。',
      },
      {
        title:'烧录 esp32-camera 示例，单帧捕获可解码 JPEG',
        detail:'在 ESP-IDF 项目添加 espressif/esp32-camera 组件（或使用 Arduino-ESP32 内置驱动），启用 PSRAM，先用单帧缓冲抓出清晰可解码的 JPEG 图，确认室内与强光下的自动曝光表现。',
        cmd:'idf.py add-dependency "espressif/esp32-camera" && idf.py set-target esp32s3 && idf.py build flash monitor',
      },
      {
        title:'导出照片到本页「一看即懂」直接验证识别效果',
        detail:'先别急着写后端！把开发板拍出的实机 JPEG 导出到电脑，打开体验中心的「一看即懂」切到「我的照片」上传并提问，用真实画质检验不同分辨率（VGA vs SVGA）对识别准确率的影响。',
      },
      {
        title:'产品化升级：用自有 HTTPS 网关接管上传与鉴权',
        detail:'确定画质与 Prompt 达标后，搭建设备端 HTTPS 网关保存云端凭证、做设备身份认证、图片压缩与请求去重，实现「设备按键拍照 → 网关问模型 → 设备收结果」。',
      },
    ],
    tasks:[
      ['原型',1,2,'匹配板卡 pins/PSRAM，捕获可解码 JPEG；网页上传校验。'],
      ['链路联调',2,3,'产品 HTTPS 网关、设备认证、照片缩放与超时、回传与用量记录。'],
      ['试制准备',4,8,'镜头/外壳/光照、功耗/长稳、OTA 与隐私；另估量产认证。'],
    ],
    hours:[200,400], serverMonthly:[80,300], tooling:[2000,10000],
    build:[
      '按固定提交核对驱动支持；IDF 项目添加 espressif/esp32-camera，启用 PSRAM；Arduino-ESP32 已包含驱动。',
      '使用与你的板型匹配的官方示例和 camera pins；先以 JPEG 单帧缓冲验证，再评估持续捕获。',
      '从设备导出一张 JPEG，在“一看即懂”选择“我的照片”上传；这一手工文件路线已经具备网页能力，尚未实机采集。',
      '产品链路需新增自有 HTTPS 网关保存服务端凭证、设备认证、限流与请求去重；静态网页不能充当这个网关。',
    ],
    acceptance:['不同光照下 JPEG 可解码且不超过 7 MiB','Wi-Fi 开启时连续捕获不丢帧','照片同意/删除、Key 不进入固件','请求去重、用量及设备 ACK 可追踪'],
    gaps:['当前没有实机照片/功耗证据','产品 HTTPS 网关和设备回传尚未交付','网页体验不证明摄像头板卡已经完成联调'],
    sample:['按键捕获示例 JPEG（演练）','本机导出 → 网页选择照片（演练）','示例问题：这是什么菜？（演练）','固定回答：宫保鸡丁（演练）'],
  },
  {
    id:'skainet-control',
    title:'ESP-Skainet · 离线语音控制',
    tag:'纯端侧零云费',
    difficulty:'进阶级',
    duration:'1–2 周',
    chip:'S3-Korvo-1 · MultiNet',
    stepSummary:'4 步：准备音频套件 → 烧录中文命令示例 → 接入 LED 白名单 → 断网 100 条实测',
    category:'04-agent-hardware',
    scene:'04-agent-hardware.bailian',
    variant:'offline',
    demoLabel:'先看离线语音方案回放',
    demoHref:'#/s/04-agent-hardware.bailian/offline',
    summary:'完全不连云端、零 Token 费用的纯端侧语音硬件：麦克风经 AFE 降噪、WakeNet 唤醒与 MultiNet 识别中文命令，本地白名单校验后直接控制 LED 与外设。',
    assessment:{
      upstream:'ESP-Skainet 与 ESP-SR 提供离线语音组件，在乐鑫产品上可按相应许可用于商业集成。',
      combination:'S3-Korvo-1、离线命令与 LED 回执仍需集成；芯片限定、模型、唤醒词和商标权利须逐项核对。',
      delivery:'本仓已提供参考链路、BOM 与演练；LED 映射、状态协议和产品 OTA 尚未交付，实机识别与可靠性待验证。',
    },
    license:'ESPRESSIF MIT：仅授权用于乐鑫产品，非无条件的通用 MIT',
    licenseNote:'乐鑫芯片路线可评估商业使用，须保留许可并核对 ESP-SR、模型、唤醒词与商标授权。先控制 LED；继电器、电机等执行器需要独立工程设计。',
    sources:[
      source('espressif/esp-skainet','4f3d8252373fdbbec7c20add928ff084aeff4066','README.md','官方示例、支持板卡与模型'),
      source('espressif/esp-skainet','4f3d8252373fdbbec7c20add928ff084aeff4066','LICENSE','ESPRESSIF MIT 的芯片限定'),
      source('espressif/esp-skainet','4f3d8252373fdbbec7c20add928ff084aeff4066','examples/cn_speech_commands_recognition/README.md','中文命令示例与外接扬声器要求'),
      source('espressif/esp-sr','76581015af7075681814627a5bb03d2f3f328f8a','README.md','MultiNet 与唤醒词权利说明'),
      source('espressif/esp-sr','76581015af7075681814627a5bb03d2f3f328f8a','LICENSE','语音组件许可'),
    ],
    board:'ESP32-S3-Korvo-1 音频开发套件；其音频输入已包含在套件成本中。',
    bom:[['S3-Korvo-1 音频套件（含音频输入）',220,420],['4–6 Ω 外接扬声器',5,12],['5V 电源',20,35],['USB 线与调试线',10,20],['LED、限流电阻和原型外壳',15,30]],
    chain:['麦克风输入','AFE 降噪／WakeNet','MultiNet 离线命令 ID','本地白名单＋防重复触发','LED 状态改变','串口事件与状态回执'],
    tutorialSteps:[
      {
        title:'准备 S3-Korvo-1 音频开发套件与外接喇叭',
        detail:'S3-Korvo-1 自带三麦阵列与音频编解码芯片，接上一颗 4–6 Ω 外接扬声器和 5V 电源即可开始原型开发；先用 LED + 限流电阻作为执行反馈，不要直接上强电继电器。',
      },
      {
        title:'拉取 ESP-Skainet 并烧录中文离线命令示例',
        detail:'进入 examples/cn_speech_commands_recognition 目录，严格按该示例 README 指定的 ESP-IDF 版本初始化环境（不要与小智固件的 IDF 环境混用），在 menuconfig 中选中 S3-Korvo-1 与中文 MultiNet 模型分区后烧录。',
        cmd:'cd examples/cn_speech_commands_recognition && idf.py set-target esp32s3 && idf.py menuconfig && idf.py build flash monitor',
      },
      {
        title:'实现本地命令白名单、防抖与串口状态回执',
        detail:'将 MultiNet 返回的命令 ID 映射到明确的白名单动作表，加入时间窗防重复触发和状态 ACK 输出。先确保说「打开客厅灯」能稳定点亮 LED 并在串口打印回执。',
        tip:'避坑提醒：离线命令词表越长、发音越接近，误触发率越高；首批指令建议控制在 10–20 条高区分度短语。',
      },
      {
        title:'彻底断网做 100 句压测，记录命中与误唤醒',
        detail:'拔掉路由器或关闭 Wi-Fi，在 1 米 / 3 米及背景音乐干扰下分别说满 100 条命令，统计命中率、拒识率与误唤醒次数，验证掉电重启后不会误动作。',
      },
    ],
    tasks:[
      ['原型',1,2,'官方中文命令示例；核对音频板型、模型分区与 LED 回执。'],
      ['链路联调',1,2,'命令白名单、误触发率、不同距离与噪声、掉电恢复。'],
      ['试制准备',4,8,'定制板/麦阵、声学标定、离线升级与寿命验证；非官方交付承诺。'],
    ],
    hours:[160,320], serverMonthly:[0,0], tooling:[2000,8000],
    build:[
      '按固定提交取 ESP-Skainet，进入 examples/cn_speech_commands_recognition；使用该示例实际声明的 IDF/依赖，不按小智的 IDF 版本混装。',
      '根据官方 S3-Korvo-1 板卡说明选择音频板型与模型；idf.py set-target esp32s3 → menuconfig → build flash monitor。',
      '把命令 ID 映射到 LED 白名单，增加防重复触发与 ACK；这一步是项目集成工作，不是上游开箱即有的产品。',
      '拔掉 Wi-Fi 后重复命令并保留串口日志，验证无云端依赖；网页的断网回放用于先理解规则。',
    ],
    acceptance:['≥100 条语音：命中、拒识、误唤醒分别统计','断网后命令与 ACK 正常','掉电/重复命令不会误动作','芯片限定许可与唤醒词权利核查'],
    gaps:['当前未对真实开发板烧录或测误触发','LED 映射、状态协议和产品 OTA 需集成','本地推理云费为零不代表硬件、研发和运维零成本'],
    sample:['“打开客厅灯”（固定演练）','MultiNet → 允许的命令 ID（演练）','本地白名单通过，LED 打开（演练）','状态 ACK：on（演练）'],
  },
];

export function hardwareEstimate(project, {units=1,hourly=120,cloudPerUse=null,usesPerDay=30}={}) {
  for (const [value,min,max] of [[units,1,10000],[hourly,0,10000],[usesPerDay,0,100000]]) {
    if (!Number.isFinite(value)||value<min||value>max) throw Error('数量、工时单价或日调用次数超出范围');
  }
  if (!Number.isInteger(units) || !Number.isInteger(usesPerDay)) throw Error('数量和日调用次数必须为整数');
  if (cloudPerUse!=null && (!Number.isFinite(cloudPerUse)||cloudPerUse<0||cloudPerUse>10000)) throw Error('单次云费无效');
  const bom=project.bom.reduce((a,row)=>[a[0]+row[1],a[1]+row[2]],[0,0]);
  const nre=project.hours.map((h,i)=>h*hourly+project.tooling[i]);
  const hardware=bom.map(n=>n*units);
  const service=project.serverMonthly.map(n=>n*12);
  const cloud=cloudPerUse==null?null:cloudPerUse*usesPerDay*365*units;
  const subtotal=hardware.map((n,i)=>n+nre[i]+service[i]);
  return {bom,hardware,nre,service,cloud,subtotal,total:cloud==null?null:subtotal.map(n=>n+cloud)};
}

export function hardwareTrace(project, {offline=false}={}) {
  const blocked=offline&&project.id!=='skainet-control';
  const lines=blocked?['模拟断网：上云路径停止；未发起模型请求。','保留本机素材，恢复连接后由用户重新开始。']:project.sample;
  return {
    schema:'aihw/trace@0.1',solution:project.scene,variant:project.variant,mode:'mock',kit:'hardware-plan',args:[],title:project.title,
    region:'local',models:[],timing:'none',
    events:lines.map((text,i)=>({i,t_ms:null,tag:i===lines.length-1?'演练结果':'模拟设备',kind:i===lines.length-1?'result':'device',text,lines:[],assets:[]})),
    result:{models:[],first_token_ms:null,cost:null,sample:'固定链路演练，未连接板卡',note:'无网络请求；不能作为硬件实测或账单证据'},
    inputs:[],outputs:[{path:'out/hardware-plan.txt',media_type:'text/plain',bytes:new TextEncoder().encode(lines.join('\n')).length,asset:null,text:lines.join('\n')}],error:null,
  };
}
