import _ from "lodash";
import path from "path";
import { BILI_CDN_SELECT_LIST, BILI_DEFAULT_CDN_LIST, BILI_DOWNLOAD_METHOD, BILI_RESOLUTION_LIST, VIDEO_CODEC_LIST, YOUTUBE_GRAPHICS_LIST, NETEASECLOUD_QUALITY_LIST, KUGOU_QUALITY_LIST, QQ_MUSIC_QUALITY_LIST, SONG_REQUEST_PLATFORM_LIST, DOUYIN_BGM_SEND_TYPE, DOUYIN_COMMENT_COUNT_LIST, DOUYIN_COMMENT_CHUNK_SIZE_LIST, BILI_COMMENT_COUNT_LIST, BILI_COMMENT_CHUNK_SIZE_LIST, LINK_SUMMARY_RESOLVE_MODE_LIST, LINK_SUMMARY_YUANBAO_MODEL_LIST } from "./constants/constant.js";
import { RESOLVE_CONTROLLER_NAME_ENUM } from "./constants/resolve.js";
import model from "./model/config.js";

const pluginName = `rconsole-plugin`;

const _path = process.cwd() + `/plugins/${pluginName}`;
export function supportGuoba() {
    let globalWhitelist = Object.values(RESOLVE_CONTROLLER_NAME_ENUM).map(value => ({ value }));
    const globalWhitelistComponent = globalWhitelist.length === 0 ? 'GTags' : 'Select'
    return {
        pluginInfo: {
            name: "R插件",
            title: pluginName,
            author: "@zhiyu",
            authorLink: "https://github.com/zhiyu1998",
            link: "https://github.com/zhiyu1998/rconsole-plugin",
            isV3: true,
            isV2: false,
            description: "专门为朋友们写的Yunzai-Bot插件，专注图片分享和生活的插件！",
            // 是否显示在左侧菜单，可选值：auto、true、false
            // 当为 auto 时，如果配置项大于等于 3 个，则显示在左侧菜单
            showInMenu: 'auto',
            // 显示图标，此为个性化配置
            // 图标可在 https://icon-sets.iconify.design 这里进行搜索
            icon: 'mdi:stove',
            // 图标颜色，例：#FF0000 或 rgb(255, 0, 0)
            iconColor: '#d19f56',
            iconPath: path.join(_path, "resources/img/rank/logo.png"),
        },
        configInfo: {
            schemas: [
                // ==================== 全局配置 ====================
                {
                    label: '全局配置',
                    component: 'SOFT_GROUP_BEGIN'
                },
                {
                    component: "Divider",
                    label: "全局配置",
                    componentProps: {
                        orientation: "left",
                        plain: true,
                    },
                },
                {
                    field: 'tools.globalBlackList',
                    label: '全局解析黑名单',
                    component: globalWhitelistComponent,
                    bottomHelpMessage: '添加后将全局禁用',
                    componentProps: {
                        allowAdd: true,
                        allowDel: true,
                        mode: 'multiple',
                        options: globalWhitelist,
                    },
                },
                {
                    field: "tools.privateResolve",
                    label: "是否启用私聊解析",
                    bottomHelpMessage:
                        "默认关闭。开启后，私聊发送链接也会触发解析。\n" +
                        "注意：本插件的事件已同时接收私聊消息，插件内的其他功能（#RBQ/#RNS/#RNQ/#RKS 等主人指令、翻xx 翻译）也会在私聊生效，且不受此开关控制",
                    component: "Switch",
                    required: false,
                },
                {
                    field: "tools.globalImageLimit",
                    label: "解析图片是否合并转发",
                    bottomHelpMessage:
                        "超过此数量的图片将使用转发消息发送，小于等于此数量则直接发送图片。设置为0表示始终使用转发消息。支持平台：抖音、B站动态专栏、小红书、微博、米游社、小黑盒、最右、贴吧、小飞机TG、通用解析(皮皮虾等)",
                    component: "InputNumber",
                    required: false,
                    componentProps: {
                        placeholder: "请输入合并转发阈值（默认0=始终转发）",
                    },
                },
                {
                    field: "tools.imageBatchThreshold",
                    label: "全局图片分批阈值",
                    bottomHelpMessage: "超过此数量的图片将分批发送（默认50张），设置为0表示不限制。适用于抖音、哔哩哔哩动态、小红书、微博、米游社等所有图片解析",
                    component: "InputNumber",
                    required: false,
                    componentProps: {
                        placeholder: "请输入图片分批阈值（默认50）",
                    },
                },
                {
                    field: "tools.msgElementLimit",
                    label: "全局单条消息元素限制",
                    bottomHelpMessage:
                        "单条转发消息最大元素数（图+文混合），超过则分成多个转发消息发送（默认50）。目前适用于哔哩哔哩动态、小黑盒。如果发送失败可尝试降低此值",
                    component: "InputNumber",
                    required: false,
                    componentProps: {
                        placeholder: "请输入单条消息最大元素数（默认50）",
                    },
                },
                {
                    field: "tools.identifyPrefix",
                    label: "识别前缀",
                    bottomHelpMessage: "识别前缀，比如你识别哔哩哔哩，那么就有：✅ 识别：哔哩哔哩",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "请输入识别前缀",
                    },
                },
                {
                    field: "tools.proxyAddr",
                    label: "魔法地址",
                    bottomHelpMessage: "tiktok/小蓝鸟等要使用魔法时需要填写",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "请输入魔法地址（默认：127.0.0.1）",
                    },
                },
                {
                    field: "tools.proxyPort",
                    label: "魔法端口",
                    bottomHelpMessage: "tiktok/小蓝鸟等要使用魔法时需要填写",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "请输入端口（默认：7890）",
                    },
                },
                {
                    field: "tools.forceOverseasServer",
                    label: "强制使用海外服务器",
                    bottomHelpMessage: "设置为开启时，Twitter、TikTok等平台将强制不使用代理",
                    component: "Switch",
                    required: false,
                },
                {
                    field: "tools.videoCodec",
                    label: "视频编码选择",
                    bottomHelpMessage:
                        "影响B站和YouTube的视频编码选择：\n" +
                        "• 自动：B站 （HEVC > AV1 > AVC），YouTube （AV1 > VP9 > AVC），推荐大多数用户使用\n" +
                        "• AV1：压缩效率最高，文件最小，但PC QQ内置播放器可能无法正常播放\n" +
                        "• HEVC(H.265)：高效编码，文件较小，现代设备广泛支持（YouTube无此编码会自动降级）\n" +
                        "• AVC(H.264)：兼容性最佳，所有设备都能播放，但文件较大",
                    component: "Select",
                    componentProps: {
                        options: VIDEO_CODEC_LIST,
                    }
                },
                {
                    field: "tools.defaultPath",
                    label: "视频暂存位置",
                    bottomHelpMessage:
                        "视频暂存位置(如果你对你系统我的文件非常了解可以修改，不然不建议)",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "请输入视频暂存位置",
                    },
                },
                {
                    field: "tools.videoSizeLimit",
                    label: "视频大小限制",
                    bottomHelpMessage:
                        "视频大小限制（单位MB），超过大小则转换成群文件上传",
                    component: "InputNumber",
                    required: false,
                    componentProps: {
                        placeholder: "请输入视频大小限制",
                    },
                },
                {
                    field: "tools.streamDuration",
                    label: "解析直播时长",
                    bottomHelpMessage:
                        "解析直播（目前涉及哔哩哔哩、抖音）时长，单位：秒（默认：10秒），建议时间为10~60，不然也没人看",
                    component: "InputNumber",
                    required: false,
                    componentProps: {
                        placeholder: "请输入最大解析直播时长",
                    },
                },
                {
                    field: "tools.streamCompatibility",
                    label: "直播是否开启兼容模式",
                    bottomHelpMessage:
                        "兼容模式，NCQQ不用开，其他ICQQ、LLO需要开启",
                    component: "Switch",
                    required: false,
                },

                // ==================== 哔哩哔哩 ====================
                {
                    label: '哔哩哔哩',
                    component: 'SOFT_GROUP_BEGIN'
                },
                {
                    component: "Divider",
                    label: "哔哩哔哩配置",
                    componentProps: {
                        orientation: "left",
                        plain: true,
                    },
                },
                {
                    field: "tools.biliSessData",
                    label: "哔哩哔哩SESSDATA",
                    bottomHelpMessage:
                        "如何获取具体参考我的文档说明：https://gitee.com/kyrzy0416/rconsole-plugin#Q&A",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "请输入哔哩哔哩SESSDATA",
                    },
                },
                {
                    field: "tools.biliResolution",
                    label: "bili最高分辨率",
                    bottomHelpMessage:
                        "【开不开BBDown都同步】哔哩哔哩的最高分辨率，默认为480p，可以自行根据服务器进行调整",
                    component: "Select",
                    componentProps: {
                        options: BILI_RESOLUTION_LIST,
                    }
                },
                {
                    field: "tools.biliDownloadMethod",
                    label: "bili下载方式",
                    bottomHelpMessage:
                        "哔哩哔哩的下载方式：默认使用原生稳定的下载方式，如果你在乎内存可以使用轻量的wget和axel下载方式，如果在乎性能可以使用Aria2下载",
                    component: "Select",
                    componentProps: {
                        options: BILI_DOWNLOAD_METHOD,
                    }
                },
                {
                    field: "tools.biliSmartResolution",
                    label: "智能分辨率",
                    bottomHelpMessage:
                        "从API最高画质开始，自动选择不超过文件大小限制的最佳画质。编码选择受「全局配置-视频编码选择」影响。⚠️ 注意：智能分辨率开启时会自动禁用BBDown（因为BBDown不支持文件大小限制功能）",
                    component: "Switch",
                    required: false,
                },
                {
                    field: "tools.biliFileSizeLimit",
                    label: "文件大小限制",
                    bottomHelpMessage:
                        "智能分辨率视频大小限制（单位MB），超过大小则降低画质，配合智能分辨率使用",
                    component: "InputNumber",
                    required: false,
                    componentProps: {
                        placeholder: "请输入文件大小限制（MB，默认100）",
                    },
                },
                {
                    field: "tools.biliMinResolution",
                    label: "智能分辨率最低画质",
                    bottomHelpMessage:
                        "智能分辨率降画质的底线，不会降到比这个更低的画质。如果最低画质仍然超出文件大小限制，则放弃解析并提示用户",
                    component: "Select",
                    componentProps: {
                        options: BILI_RESOLUTION_LIST,
                    }
                },
                {
                    field: "tools.biliUseBBDown",
                    label: "BBDown接管下载",
                    bottomHelpMessage:
                        "【默认不开启，涉及范围只有哔哩哔哩，开启后默认最高画质发送】如果不爱折腾就使用默认下载方式。⚠️ 注意：开启智能分辨率时，BBDown会自动禁用（因为BBDown不支持文件大小限制功能）",
                    component: "Switch",
                    required: false,
                },
                {
                    field: "tools.biliCDN",
                    label: "BBDown强制CDN",
                    bottomHelpMessage: "【仅BBDown生效】哔哩哔哩的CDN地址更换，如果不需要默认不使用",
                    component: "Select",
                    componentProps: {
                        options: BILI_CDN_SELECT_LIST,
                    }
                },
                {
                    field: "tools.biliDefaultCDN",
                    label: "默认下载CDN策略",
                    bottomHelpMessage:
                        "【原生/Aria2/Axel下载方式生效】CDN选择策略：\n" +
                        "• 自动选择：智能避开慢速CDN，优先选择快速CDN（推荐）\n" +
                        "• 使用API原始CDN：不做任何切换，直接使用B站API返回的CDN\n" +
                        "• 强制切换到镜像站：强制将所有CDN替换为B站镜像站",
                    component: "Select",
                    componentProps: {
                        options: BILI_DEFAULT_CDN_LIST,
                    }
                },
                {
                    field: "tools.biliBangumiDirect",
                    label: "番剧直接解析",
                    bottomHelpMessage:
                        "开启后番剧将使用正常视频解析流程进行下载",
                    component: "Switch",
                    required: false,
                },
                {
                    field: "tools.biliBangumiResolution",
                    label: "番剧独立画质",
                    bottomHelpMessage:
                        "番剧独立画质设置，开启番剧直接解析后生效，默认为480p",
                    component: "Select",
                    componentProps: {
                        options: BILI_RESOLUTION_LIST,
                    }
                },
                {
                    field: "tools.biliBangumiDuration",
                    label: "番剧最大时长限制",
                    bottomHelpMessage:
                        "番剧超过此时长将不解析（单位：秒），默认30分钟（1800秒）",
                    component: "InputNumber",
                    required: false,
                    componentProps: {
                        placeholder: "请输入番剧最大限制时长（默认30分钟）",
                    },
                },
                {
                    field: "tools.biliDuration",
                    label: "视频最大时长限制",
                    bottomHelpMessage:
                        "超过时长无法解析（单位：秒），保护服务器性能，计算公式：8分钟 x 60秒 = 480秒",
                    component: "InputNumber",
                    required: false,
                    componentProps: {
                        placeholder: "请输入哔哩哔哩的视频最大限制时长（默认8分钟）",
                    },
                },
                {
                    field: "tools.biliIntroLenLimit",
                    label: "哔哩哔哩的简介长度限制",
                    bottomHelpMessage:
                        "防止简介过长刷屏",
                    component: "InputNumber",
                    required: false,
                    componentProps: {
                        placeholder: "请输入哔哩哔哩的简介长度限制（默认50个字符），填 0 或者 -1 可以不做任何限制，显示完整简介",
                    },
                },
                {
                    field: "tools.biliDisplayCover",
                    label: "是否显示封面",
                    bottomHelpMessage:
                        "默认显示，哔哩哔哩是否显示封面",
                    component: "Switch",
                    required: true,
                },
                {
                    field: "tools.biliDisplayInfo",
                    label: "是否显示相关信息",
                    bottomHelpMessage:
                        "默认显示，哔哩哔哩是否显示相关信息（点赞、硬币、收藏、分享、播放数、弹幕数、评论数）",
                    component: "Switch",
                    required: true,
                },
                {
                    field: "tools.biliDisplayIntro",
                    label: "是否显示简介",
                    bottomHelpMessage:
                        "默认显示，哔哩哔哩是否显示简介",
                    component: "Switch",
                    required: true,
                },
                {
                    field: "tools.biliDisplayOnline",
                    label: "是否显示在线人数",
                    bottomHelpMessage:
                        "默认显示，哔哩哔哩是否显示在线人数",
                    component: "Switch",
                    required: true,
                },
                {
                    field: "tools.biliDisplaySummary",
                    label: "是否显示总结",
                    bottomHelpMessage:
                        "默认不显示，哔哩哔哩是否显示总结",
                    component: "Switch",
                    required: true,
                },
                {
                    field: "tools.biliComments",
                    label: "是否开启评论图片",
                    bottomHelpMessage: "默认关闭，开启后解析B站视频、动态、专栏时，会发送评论截图",
                    component: "Switch",
                    required: false,
                },
                {
                    field: "tools.biliCommentCount",
                    label: "评论展示数量",
                    bottomHelpMessage:
                        "默认推荐显示 5 条。数量越多，接口处理、图片渲染和发送性能越差",
                    component: "Select",
                    componentProps: {
                        options: BILI_COMMENT_COUNT_LIST,
                    },
                    required: false,
                },
                {
                    field: "tools.biliCommentChunkSize",
                    label: "单张截图评论数",
                    bottomHelpMessage:
                        "单张评论图最多展示多少条评论，默认 10。超过这个数量会拆成多张截图发送，例如展示 20 条、单张 10 条时会拆成 2 张图",
                    component: "Select",
                    componentProps: {
                        options: BILI_COMMENT_CHUNK_SIZE_LIST,
                    },
                    required: false,
                },

                // ==================== 抖音 ====================
                {
                    label: '抖音',
                    component: 'SOFT_GROUP_BEGIN'
                },
                {
                    component: "Divider",
                    label: "抖音配置",
                    componentProps: {
                        orientation: "left",
                        plain: true,
                    },
                },
                {
                    field: "tools.douyinCookie",
                    label: "抖音的Cookie",
                    bottomHelpMessage:
                        "登陆https://www.douyin.com/ - F12 - 自己替换一下：odin_tt=xxx;passport_fe_beating_status=xxx;sid_guard=xxx;uid_tt=xxx;uid_tt_ss=xxx;sid_tt=xxx;sessionid=xxx;sessionid_ss=xxx;sid_ucp_v1=xxx;ssid_ucp_v1=xxx;passport_assist_user=xxx;ttwid=xxx;",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "请输入抖音的Cookie",
                    },
                },
                {
                    field: "tools.douyinDuration",
                    label: "视频最大时长限制",
                    bottomHelpMessage:
                        "超过时长无法解析（单位：秒），保护服务器性能，计算公式：8分钟 x 60秒 = 480秒",
                    component: "InputNumber",
                    required: false,
                    componentProps: {
                        placeholder: "请输入视频的最大限制时长（默认8分钟）",
                    },
                },
                {
                    field: "tools.douyinCompression",
                    label: "是否开启视频压缩",
                    bottomHelpMessage: "开启后分辨率降为 720p，关闭则为 1080p",
                    component: "Switch",
                    required: false,
                },
                {
                    field: "tools.douyinEnableSsrBackup",
                    label: "是否开启 SSR 兜底",
                    bottomHelpMessage:
                        "默认关闭。开启后仅在普通抖音视频无 Cookie 或主接口失败时，尝试走 SSR 免 Cookie 兜底解析；不覆盖直播、图集/动图、评论接口",
                    component: "Switch",
                    required: false,
                },
                {
                    field: "tools.douyinDisplayCover",
                    label: "是否显示封面",
                    bottomHelpMessage: "默认显示，是否显示封面",
                    component: "Switch",
                    required: false,
                },
                {
                    field: "tools.douyinComments",
                    label: "是否开启评论",
                    component: "Switch",
                    required: false,
                },
                {
                    field: "tools.douyinCommentCount",
                    label: "评论展示数量",
                    bottomHelpMessage:
                        "默认推荐显示 5 条。数量越多，接口处理、图片渲染和发送性能越差",
                    component: "Select",
                    componentProps: {
                        options: DOUYIN_COMMENT_COUNT_LIST,
                    },
                    required: false,
                },
                {
                    field: "tools.douyinCommentChunkSize",
                    label: "单张截图评论数",
                    bottomHelpMessage:
                        "单张评论图最多展示多少条评论，默认 10。超过这个数量会拆成多张截图发送，例如展示 20 条、单张 10 条时会拆成 2 张图",
                    component: "Select",
                    componentProps: {
                        options: DOUYIN_COMMENT_CHUNK_SIZE_LIST,
                    },
                    required: false,
                },
                {
                    field: "tools.douyinArticleForwardThreshold",
                    label: "长图文合并转发阈值",
                    bottomHelpMessage:
                        "正文长度超过此字数将使用合并转发发送，小于等于此字数则直接发送。设置为0表示始终使用合并转发（默认0、最多3000）",
                    component: "InputNumber",
                    required: false,
                    componentProps: {
                        min: 0,
                        max: 3000,
                        placeholder: "请输入合并转发字数阈值（默认0=始终转发）",
                    },
                },
                {
                    field: "tools.douyinMusic",
                    label: "是否开启背景音乐",
                    bottomHelpMessage: "开启后解析动图/图集时会同时发送背景音乐",
                    component: "Switch",
                    required: false,
                },
                {
                    field: "tools.douyinBGMSendType",
                    label: "背景音乐发送方式",
                    bottomHelpMessage:
                        "选择发送背景音乐的方式：\n" +
                        "语音(默认)：手机和pc都可见，需要下载上传，\n" +
                        "自定义音乐卡片：pc无法点击播放，无需下载上传，卡片样式协议端决定\n",
                    component: "Select",
                    componentProps: {
                        options: DOUYIN_BGM_SEND_TYPE,
                    },
                    required: false,
                },


                // ==================== 油管YouTube ====================
                {
                    label: '油管YouTube',
                    component: 'SOFT_GROUP_BEGIN'
                },
                {
                    component: "Divider",
                    label: "油管YouTube配置",
                    componentProps: {
                        orientation: "left",
                        plain: true,
                    },
                },
                {
                    field: "tools.youtubeDuration",
                    label: "油管最大解析时长",
                    bottomHelpMessage:
                        "超过时长不解析（单位：秒），保护魔法的流量，计算公式：8分钟 x 60秒 = 480秒，默认8分钟，最好不超过30分钟",
                    component: "InputNumber",
                    required: false,
                    componentProps: {
                        placeholder: "请输入YouTuBe视频最大时长限制",
                    },
                },
                {
                    field: "tools.youtubeClipTime",
                    label: "油管截取时长",
                    bottomHelpMessage:
                        "超过时长会截取指定时间（单位：秒），保护魔法的流量，计算公式：3分钟 x 60秒 = 180秒，默认不开启，最好不超过5分钟,0表无限or不开启",
                    component: "InputNumber",
                    required: false,
                    componentProps: {
                        placeholder: "请输入截取时长",
                    },
                },
                {
                    field: "tools.youtubeGraphicsOptions",
                    label: "油管最高分辨率",
                    bottomHelpMessage:
                        "油管下载的最高分辨率（默认720p，请根据自己魔法流量和服务器承载能力进行调整）",
                    component: "Select",
                    componentProps: {
                        options: YOUTUBE_GRAPHICS_LIST,
                    }
                },
                {
                    field: "tools.youtubeCookiePath",
                    label: "油管Cookie文件路径",
                    bottomHelpMessage:
                        "【！重要：这里填写的是路径，例如/path/to/cookies.txt】如果无法解析油管就填写这个Cookie",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "请输入Youtube Cookie所在的路径，例如：/path/to/cookies.txt",
                    },
                },


                // ==================== 网易云音乐 ====================
                {
                    label: '网易云音乐',
                    component: 'SOFT_GROUP_BEGIN'
                },
                {
                    component: "Divider",
                    label: "网易云音乐配置",
                    componentProps: {
                        orientation: "left",
                        plain: true,
                    },
                },
                {
                    field: "tools.isSendVocal",
                    label: "网易云开启发送音频",
                    bottomHelpMessage:
                        "默认开启，识别音乐之后是否转化群语音发送，关闭将获得一定的性能提升",
                    component: "Switch",
                    required: false,
                },
                {
                    field: "tools.useNeteaseSongRequest",
                    label: "开启点歌功能",
                    bottomHelpMessage:
                        "默认不开启；开启后可使用 #点歌 / #听 / #播放，平台由下方「点歌平台」决定",
                    component: "Switch",
                    required: false,
                },
                {
                    field: "tools.songRequestPlatform",
                    label: "点歌平台",
                    bottomHelpMessage:
                        "选择 #点歌 / #听 / #播放 使用的音乐平台；云盘相关命令始终走网易云，不受此项影响",
                    component: "Select",
                    componentProps: {
                        options: SONG_REQUEST_PLATFORM_LIST,
                    },
                },
                {
                    field: "tools.songRequestMaxList",
                    label: "点歌列表长度",
                    bottomHelpMessage:
                        "点歌选择列表长度，默认 10",
                    component: "InputNumber",
                    required: false,
                    componentProps: {
                        placeholder: "填入长度",
                    },
                },
                {
                    field: "tools.useLocalNeteaseAPI",
                    label: "使用自建网易云API",
                    bottomHelpMessage:
                        "默认不开启，有条件可以查看https://gitlab.com/Binaryify/neteasecloudmusicapi进行搭建",
                    component: "Switch",
                    required: false,
                },
                {
                    field: "tools.neteaseCloudAPIServer",
                    label: "自建网易云API地址",
                    bottomHelpMessage:
                        "填入自建API地址，例：http://localhost:3000",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "填入自建API地址",
                    },
                },
                {
                    field: "tools.neteaseCookie",
                    label: "网易云Cookie",
                    bottomHelpMessage:
                        "可以发送 #RNQ / #rnq 快捷获取 或 者在网易云官网自己获取，格式为：MUSIC_U=xxx",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "使用vip账号登陆获取更高音质解析",
                    },
                },
                {
                    field: "tools.neteaseCloudCookie",
                    label: "网易云云盘Cookie",
                    bottomHelpMessage:
                        "可以发送 #RNCQ / #rncq 快捷获取 或 者在网易云官网自己获取，格式为：MUSIC_U=xxx",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "使用vip账号登陆获取更高音质解析",
                    },
                },
                {
                    field: "tools.neteaseCloudAudioQuality",
                    label: "网易云解析最高音质",
                    bottomHelpMessage:
                        "网易云解析最高音质(目前仅针对自建最新API服务器生效！！需vip账号ck！！默认极高，杜比全景声由于编码特殊需要设备支持，更高请根据登陆的账号和服务器承载能力进行选择)",
                    component: "Select",
                    componentProps: {
                        options: NETEASECLOUD_QUALITY_LIST,
                    }
                },

                // ==================== 其他平台 ====================
                {
                    label: '其他平台',
                    component: 'SOFT_GROUP_BEGIN'
                },
                {
                    component: "Divider",
                    label: "其他平台配置",
                    componentProps: {
                        orientation: "left",
                        plain: true,
                    },
                },
                {
                    field: "tools.weiboCookie",
                    label: "微博的Cookie",
                    bottomHelpMessage:
                        "登陆https://m.weibo.cn/ - F12 - 格式：_T_WM=xxx; WEIBOCN_FROM=xxx; MLOGIN=xxx; XSRF-TOKEN=xxx; M_WEIBOCN_PARAMS=xxx",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "请输入微博的Cookie",
                    },
                },
                {
                    field: "tools.weiboComments",
                    label: "微博是否开启评论",
                    bottomHelpMessage: "开启后解析微博时会显示热门评论",
                    component: "Switch",
                    required: false,
                },
                {
                    field: "tools.xiaohongshuCookie",
                    label: "小红书的Cookie",
                    bottomHelpMessage:
                        "2024-8-2后反馈必须使用ck，不然无法解析",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "请输入小红书的Cookie",
                    },
                },
                {
                    field: "tools.weixinChannelYuanbaoCookie",
                    label: "视频号解析Cookie（腾讯元宝）",
                    bottomHelpMessage:
                        "解析微信视频号分享链接所需，浏览器登录 https://yuanbao.tencent.com 后 F12→Network→任意请求→Request Headers→Cookie 复制；也可私聊机器人发送 #设置视频号Cookie 进行设置（推荐私聊设置，更安全）",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "请输入腾讯元宝的Cookie",
                    },
                },
                {
                    field: "tools.linkSummaryResolveMode",
                    label: "链接总结模式",
                    bottomHelpMessage:
                        "链接总结方式选择：\n" +
                        "• 通用模式（默认）：浏览器抓取页面正文或内容 + 自配 AI（kimi/openai）总结，依赖 aiApiKey 配置\n" +
                        "• 元宝模式：直接把链接发给腾讯元宝抓取并总结，与视频号共用上面的元宝 Cookie；需要 Playwright Chromium（用于生成 x-uskey 签名头），且部署服务器 IP 需尽量与元宝登录 IP 一致",
                    component: "Select",
                    componentProps: {
                        options: LINK_SUMMARY_RESOLVE_MODE_LIST,
                    },
                },
                {
                    field: "tools.linkSummaryYuanbaoModel",
                    label: "元宝总结模型",
                    bottomHelpMessage:
                        "仅在「链接总结模式=元宝模式」时生效：\n" +
                        "• 混元 175B（默认）：hunyuan_gpt_175B_0404，元宝网页默认模型\n" +
                        "• DeepSeek V3：deep_seek_v3，对应网页端切换 DeepSeek 时的 chatModelId",
                    component: "Select",
                    componentProps: {
                        options: LINK_SUMMARY_YUANBAO_MODEL_LIST,
                    },
                },
                {
                    field: "tools.kugouApiServer",
                    label: "酷狗API地址",
                    bottomHelpMessage:
                        "自建 KuGouMusicApi 服务地址，自建教程：https://github.com/MakcRe/KuGouMusicApi",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "请输入酷狗开源API地址",
                    },
                },
                {
                    field: "tools.kugouAudioQuality",
                    label: "酷狗解析音质",
                    bottomHelpMessage:
                        "酷狗歌曲解析优先选择的音质，若目标歌曲不支持则自动降级",
                    component: "Select",
                    componentProps: {
                        options: KUGOU_QUALITY_LIST,
                    }
                },
                {
                    field: "tools.kugouCookie",
                    label: "酷狗搜索Cookie",
                    bottomHelpMessage:
                        "仅在走 KuGouMusicApi 搜索兜底时使用，文档示例：token=xxx;userid=xxx;dfid=xxx；也可发送 #RKQ 自动扫码获取",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "请输入酷狗搜索Cookie",
                    },
                },
                {
                    field: "tools.qqMusicCookie",
                    label: "QQ音乐Cookie",
                    bottomHelpMessage:
                        "浏览器登录 https://y.qq.com 后 F12→Network→任意请求→Request Headers→Cookie 复制；本地直连 musics.fcg 搜索/取流用，不依赖服务器",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "请输入QQ音乐Cookie",
                    },
                },
                {
                    field: "tools.qqMusicAudioQuality",
                    label: "QQ音乐解析音质",
                    bottomHelpMessage:
                        "QQ音乐歌曲解析优先选择的音质，若目标歌曲不支持则自动降级；auto=按默认候选顺序（低码率OGG→128K→320K→M4A→试听）",
                    component: "Select",
                    componentProps: {
                        options: QQ_MUSIC_QUALITY_LIST,
                    }
                },

                // ==================== 小黑盒 ====================
                {
                    label: '小黑盒',
                    component: 'SOFT_GROUP_BEGIN'
                },
                {
                    component: "Divider",
                    label: "小黑盒配置",
                    componentProps: {
                        orientation: "left",
                        plain: true,
                    },
                },
                {
                    field: "tools.xiaoheiheCookie",
                    label: "小黑盒的Cookie",
                    bottomHelpMessage:
                        "登陆https://www.xiaoheihe.cn/ - F12 - 格式：x_xhh_tokenid=xxx，小黑盒目前用的硬编码ck，有概率会出现需要验证码的情况，通常使用分享链接而不是web链接即可解决，后续有大佬出手的话可以换成动态ck",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "请输入小黑盒的Cookie",
                    },
                },

                // ==================== AI配置 ====================
                {
                    label: 'AI配置',
                    component: 'SOFT_GROUP_BEGIN'
                },
                {
                    component: "Divider",
                    label: "AI配置",
                    componentProps: {
                        orientation: "left",
                        plain: true,
                    },
                },
                {
                    field: "tools.aiBaseURL",
                    label: "AI接口地址",
                    bottomHelpMessage:
                        "支持Kimi、OpenAI、Claude等，例如官方的可以填写：https://api.moonshot.cn，如果是本机可以填写：http://localhost:8000",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "请输入AI接口地址",
                    },
                },
                {
                    field: "tools.aiApiKey",
                    label: "AI的key",
                    bottomHelpMessage:
                        "服务商提供的api key，如果是官方的就是sk-....，如果是本机的就是ey...（推荐使用ey因为sk没有联网功能）",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "请输入AI的key",
                    },
                },
                {
                    field: "tools.aiModel",
                    label: "AI的模型",
                    bottomHelpMessage:
                        "默认使用的是moonshot-v1-8k，也可以自定义模型，只要能联网就能使用！",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "请输入AI的模型，例如：moonshot-v1-8k，使用kimi则不用填写",
                    },
                },

                // ==================== 高级配置 ====================
                {
                    label: '高级配置',
                    component: 'SOFT_GROUP_BEGIN'
                },
                {
                    component: "Divider",
                    label: "高级配置",
                    componentProps: {
                        orientation: "left",
                        plain: true,
                    },
                },
                {
                    field: "tools.deeplApiUrls",
                    label: "DeeplX API地址集合",
                    bottomHelpMessage: "可以参考：https://github.com/OwO-Network/DeepLX，进行搭建，也可以使用内置",
                    component: "Input",
                    required: false,
                    componentProps: {
                        placeholder: "请输入DeeplX API地址集合",
                    },
                },
                {
                    field: "tools.queueConcurrency",
                    label: "队列长度",
                    bottomHelpMessage:
                        "【目前只涉及哔哩哔哩的下载功能】允许队列下载个数：根据服务器性能设置可以并发下载的个数，如果你的服务器比较强劲，就选择4~12，较弱就一个一个下载，选择1",
                    component: "InputNumber",
                    required: false,
                    componentProps: {
                        placeholder: "如果你的服务器比较强劲，就写4~12（比如4，就是可以4个人同时下载），较弱就一个一个下载，写1",
                    },
                },
                {
                    field: "tools.videoDownloadConcurrency",
                    label: "下载并发个数",
                    bottomHelpMessage:
                        "【涉及哔哩哔哩、抖音、YouTuBe、tiktok】下载并发个数：与【允许多用户下载个数】不同，这个功能影响下载速度。默认是1表示不使用，使用根据服务器性能进行选择，如果不确定是否可以用1即可，高性能服务器随意4~12都可以，看CPU的实力",
                    component: "InputNumber",
                    required: false,
                    componentProps: {
                        placeholder: "不确定用1即可，高性能服务器随意4~12都可以，看CPU的实力",
                    },
                },

                // ==================== 帮助与文档 ====================
                {
                    label: '帮助与文档',
                    component: 'SOFT_GROUP_BEGIN'
                },
                {
                    component: "Divider",
                    label: "官方资源",
                    componentProps: {
                        orientation: "left",
                        plain: true,
                    },
                },
                {
                    field: 'pluginHome',
                    label: '插件首页（必读）🔥',
                    component: 'Input',
                    componentProps: {
                        readonly: true,
                        defaultValue: 'https://github.com/zhiyu1998/rconsole-plugin'
                    }
                },
                {
                    field: 'helpDoc',
                    label: '官方文档 📚',
                    component: 'Input',
                    componentProps: {
                        readonly: true,
                        defaultValue: 'https://zhiyu1998.github.io/rconsole-plugin/'
                    }
                },
                {
                    component: "Divider",
                    label: "相关项目推荐",
                    componentProps: {
                        orientation: "left",
                        plain: true,
                    },
                },
                {
                    field: 'tgChannel',
                    label: 'TG频道 📢',
                    bottomHelpMessage: '分享日常冲浪互联网看到好玩的网站、app应用',
                    component: 'Input',
                    componentProps: {
                        readonly: true,
                        defaultValue: 'https://t.me/RrOrangeAndFriends'
                    }
                },
                {
                    field: 'orangeSideBar',
                    label: '大橘侧边栏 🍊',
                    bottomHelpMessage: '一个开源的网页侧边栏 AI 对话总结工具，支持 OpenAI、Gemini、Anthropic 规范的 API，支持自动摘要、联网搜索、多轮对话、视频字幕总结、论文模式等功能',
                    component: 'Input',
                    componentProps: {
                        readonly: true,
                        defaultValue: 'https://github.com/zhiyu1998/OrangeSideBar'
                    }
                },
                {
                    field: 'complementarySet',
                    label: 'R插件补集 🎁',
                    bottomHelpMessage: '基于 Yunzai 的 R 插件补集，写给好朋友们的比较好玩的插件！',
                    component: 'Input',
                    componentProps: {
                        readonly: true,
                        defaultValue: 'https://github.com/zhiyu1998/rconsole-plugin-complementary-set'
                    }
                },
            ],
            getConfigData() {
                const toolsData = {
                    tools: model.getConfig("tools"),
                };
                return toolsData;
            },
            setConfigData(data, { Result }) {
                let config = {};
                let cfg = model.getConfig("tools");
                for (let [key, value] of Object.entries(data)) {
                    // 特殊处理这个，需要全覆盖
                    if (key === "tools.globalBlackList") {
                        _.set(cfg, "globalBlackList", value);
                    }
                    _.set(config, key, value);
                }
                // 合并配置项
                config = _.merge({}, cfg, config.tools);
                // 保存
                model.saveAllConfig("tools", config);
                return Result.ok({}, "保存成功~");
            },
        },
    };
}
