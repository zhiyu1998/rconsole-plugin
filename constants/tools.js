/**
 * AI总结API
 * https://github.com/SocialSisterYi/bilibili-API-collect/blob/master/docs/misc/sign/wbi.md
 * @type {string}
 */
export const BILI_SUMMARY = "https://api.bilibili.com/x/web-interface/view/conclusion/get";

/**
 * 视频流URL
 * https://github.com/SocialSisterYi/bilibili-API-collect/blob/master/docs/video/videostream_url.md
 * @type {string}
 */
export const BILI_PLAY_STREAM = "https://api.bilibili.com/x/player/wbi/playurl?cid={cid}&bvid={bvid}&qn={qn}&fnval={fnval}&fourk={fourk}";

/**
 * 动态信息
 * https://github.com/SocialSisterYi/bilibili-API-collect/blob/master/docs/opus/detail.md
 * @type {string}
 */
export const BILI_DYNAMIC = "https://api.bilibili.com/x/polymer/web-dynamic/v1/opus/detail?id={}&features=onlyfansVote,onlyfansAssetsV2,decorationCard,htmlNewStyle,ugcDelete,editable,opusPrivateVisible,tribeeEdit,avatarAutoTheme,avatarTypeOpus";

/**
 * BVID -> CID
 * https://github.com/SocialSisterYi/bilibili-API-collect/blob/33bde6f6afcac2ff8c6f7069f08ce84065a6cff6/docs/video/info.md?plain=1#L4352
 * @type {string}
 */
export const BILI_BVID_TO_CID = "https://api.bilibili.com/x/player/pagelist?bvid={bvid}&jsonp=jsonp";

/**
 * 视频基本信息API
 * https://github.com/SocialSisterYi/bilibili-API-collect/blob/master/docs/video/info.md
 * @type {string}
 */
export const BILI_VIDEO_INFO = "http://api.bilibili.com/x/web-interface/view";

/**
 * B站评论（经典分页接口 支持视频/动态/专栏）
 * https://github.com/SocialSisterYi/bilibili-API-collect/blob/master/docs/comment/list.md
 * @type {string}
 */
export const BILI_REPLY_PAGE = "https://api.bilibili.com/x/v2/reply?type={type}&oid={oid}&sort=1&ps={ps}&pn=1&nohot=0";

/**
 * 视频评论（懒加载 WBI 接口）
 * https://github.com/SocialSisterYi/bilibili-API-collect/blob/master/docs/comment/list.md
 * @type {string}
 */
export const BILI_REPLY_WBI_MAIN = "https://api.bilibili.com/x/v2/reply/wbi/main";

/**
 * 登录基本信息
 * https://github.com/SocialSisterYi/bilibili-API-collect/blob/master/docs/login/login_info.md#%E5%AF%BC%E8%88%AA%E6%A0%8F%E7%94%A8%E6%88%B7%E4%BF%A1%E6%81%AF
 * @type {string}
 */
export const BILI_NAV = "https://api.bilibili.com/x/web-interface/nav";

/**
 * 登录用户状态数（双端）
 * https://github.com/SocialSisterYi/bilibili-API-collect?tab=readme-ov-file
 * @type {string}
 */
export const BILI_NAV_STAT = "https://api.bilibili.com/x/web-interface/nav/stat";

/**
 * 扫码登录的二维码生成
 * https://github.com/SocialSisterYi/bilibili-API-collect/blob/master/docs/login/login_action/QR.md
 * @type {string}
 */
export const BILI_SCAN_CODE_GENERATE = "https://passport.bilibili.com/x/passport-login/web/qrcode/generate";

/**
 * 扫码登录检测然后发送令牌数据
 * https://github.com/SocialSisterYi/bilibili-API-collect/blob/master/docs/login/login_action/QR.md
 * @type {string}
 */
export const BILI_SCAN_CODE_DETECT = "https://passport.bilibili.com/x/passport-login/web/qrcode/poll?qrcode_key={}";

/**
 * 直播间信息获取
 * https://github.com/SocialSisterYi/bilibili-API-collect/blob/master/docs/live/info.md
 * @type {string}
 */
export const BILI_STREAM_INFO = "https://api.live.bilibili.com/room/v1/Room/get_info";

/**
 * 根据真实直播间号获取直播视频流
 * https://github.com/SocialSisterYi/bilibili-API-collect/blob/master/docs/live/live_stream.md
 * @type {string}
 */
export const BILI_STREAM_FLV = "https://api.live.bilibili.com/room/v1/Room/playUrl";

/**
 * 获取视频在线人数_web端
 * https://github.com/SocialSisterYi/bilibili-API-collect/blob/master/docs/video/online.md
 * @type {string}
 */
export const BILI_ONLINE = "https://api.bilibili.com/x/player/online/total?bvid={0}&cid={1}";

/**
 * 剧集基本信息
 * https://github.com/SocialSisterYi/bilibili-API-collect/blob/master/docs/bangumi/info.md
 * @type {string}
 */
export const BILI_EP_INFO = "https://api.bilibili.com/pgc/view/web/season?ep_id={}";

/**
 * 番剧视频流
 * https://github.com/SocialSisterYi/bilibili-API-collect/blob/master/docs/bangumi/videostream_url.md
 * @type {string}
 */
export const BILI_BANGUMI_STREAM = "https://api.bilibili.com/pgc/player/web/playurl?ep_id={ep_id}&cid={cid}&qn={qn}&fnval={fnval}&fourk={fourk}";

/**
 * 剧集基本信息
 * https://github.com/SocialSisterYi/bilibili-API-collect/blob/master/docs/bangumi/info.md
 * @type {string}
 */
export const BILI_SSID_INFO = "https://api.bilibili.com/pgc/web/season/section?season_id={}";

/**
 * 专栏信息
 * https://github.com/SocialSisterYi/bilibili-API-collect/blob/master/docs/article/info.md
 * @type {string}
 */
export const BILI_ARTICLE_INFO = "https://api.bilibili.com/x/article/viewinfo?id={}";

/**
 * 专栏内容
 * https://github.com/SocialSisterYi/bilibili-API-collect/blob/master/docs/article/view.md
 * @type {string}
 */
export const BILI_ARTICLE_VIEW = "https://api.bilibili.com/x/article/view?id={}";

/**
 * 米游社网页端获取文章
 * https://github.com/UIGF-org/mihoyo-api-collect/blob/main/hoyolab/article/article.md#%E8%8E%B7%E5%8F%96%E5%AE%8C%E6%95%B4%E6%96%87%E7%AB%A0%E4%BF%A1%E6%81%AF
 * @type {string}
 */
export const MIYOUSHE_ARTICLE = "https://bbs-api.miyoushe.com/post/wapi/getPostFull?post_id={}";

/**
 * 视频请求链接CDN
 * @type {string}
 */
export const XHS_VIDEO = "http://sns-video-bd.xhscdn.com/";

/**
 * dy API
 * @type {string}
 */
export const DY_INFO = "https://www.douyin.com/aweme/v1/web/aweme/detail/?device_platform=webapp&aid=6383&channel=channel_pc_web&aweme_id={}&pc_client_type=1&version_code=190500&version_name=19.5.0&cookie_enabled=true&screen_width=1344&screen_height=756&browser_language=zh-CN&browser_platform=Win32&browser_name=Firefox&browser_version=118.0&browser_online=true&engine_name=Gecko&engine_version=109.0&os_name=Windows&os_version=10&cpu_core_num=16&device_memory=&platform=PC";

/**
 * DY COMMENT API
 * @type {string}
 */
export const DY_COMMENT = "https://www.douyin.com/aweme/v1/web/comment/list/?device_platform=webapp&aid=6383&channel=channel_pc_web&aweme_id={}&cursor=0&count=20&item_type=0&insert_ids=&whale_cut_token=&cut_version=1&rcFT=&pc_client_type=1&version_code=170400&version_name=17.4.0&cookie_enabled=true&screen_width=1920&screen_height=1080&browser_language=zh-CN&browser_platform=Win32&browser_name=Chrome&browser_version=124.0.0.0&browser_online=true&engine_name=Blink&engine_version=124.0.0.0&os_name=Windows&os_version=10&cpu_core_num=20&device_memory=8&platform=PC&downlink=10&effective_type=4g&round_trip_time=50&webid=7361743797237679616";

/**
 * DY EMOJI LIST API
 * @type {string}
 */
export const DY_EMOJI_LIST = "https://www.douyin.com/aweme/v1/web/emoji/list?device_platform=webapp&aid=6383&channel=channel_pc_web&publish_video_strategy_type=2&need_all=true&update_version_code=170400&pc_client_type=1&version_code=170400&version_name=17.4.0&cookie_enabled=true&screen_width=1920&screen_height=1080&browser_language=zh-CN&browser_platform=Win32&browser_name=Chrome&browser_version=124.0.0.0&browser_online=true&engine_name=Blink&engine_version=124.0.0.0&os_name=Windows&os_version=10&device_memory=8&platform=PC&downlink=10&effective_type=4g&round_trip_time=50&webid=7361743797237679616";


/**
 * 今日头条 DY API
 * @type {string}
 */
export const DY_TOUTIAO_INFO = "https://aweme.snssdk.com/aweme/v1/play/?video_id={}&ratio=1080p&line=0";

/**
 * DY 匿名 ttwid 注册端点（纯协议无 cookie 解析用，任何访客可得，非登录态）
 * @type {string}
 */
export const DY_TTWID_REGISTER = "https://ttwid.bytedance.com/ttwid/union/register/";

/**
 * DY 视频分享页（SSR，内嵌 window._ROUTER_DATA），用于无 cookie 提取普通视频 play_addr
 * @type {string}
 */
export const DY_SHARE_VIDEO_PAGE = "https://www.iesdouyin.com/share/video/{}/";

/**
 * DY note 分享页（SSR，内嵌 window._ROUTER_DATA），用于无 cookie 提取图文/动图内容
 * @type {string}
 */
export const DY_SHARE_NOTE_PAGE = "https://www.iesdouyin.com/share/note/{}/";

/**
 * DY 分享口令正则下发接口（匿名可用 返回 command_patterns）
 * @type {string}
 */
export const DY_SHARE_SETTINGS = "https://aweme.snssdk.com/aweme/v2/platform/share/settings/";

/**
 * DY 口令承载解析接口（匿名可用 将整段口令转换为 aweme:// schema）
 * @type {string}
 */
export const DY_CARRIER_PARSE = "https://aweme.snssdk.com/aweme/share/carrier/parse/";

/**
 * DY App 端作品详情接口（用于限时日常等半私域内容兜底 需登录 Cookie + 完整设备参数）
 * @type {string}
 */
export const DY_APP_DETAIL = "https://aweme.snssdk.com/aweme/v1/aweme/detail/?aweme_id={}&aid=1128&app_name=aweme&version_code=380700&version_name=38.7.0&device_platform=android&os=android&os_version=13&channel=googleplay&device_type=SM-G998B&device_brand=samsung&language=zh&region=CN";

/**
 * DY 开放平台来源头 Web 详情接口（免 Cookie 解析长图文 article_info 需带 Origin 与 Referer）
 * @type {string}
 */
export const DY_WEB_OPEN_DETAIL = "https://www.douyin.com/aweme/v1/web/aweme/detail/?aweme_id={}&aid=6383";

/**
 * DY PC 网页端图文/长图文页面（SSR __pace_f 承载 articleInfo 正文）
 * @type {string}
 */
export const DY_WEB_NOTE_PAGE = "https://www.douyin.com/note/{}";

/**
 * DY 直播信息
 * @type {string}
 */
export const DY_LIVE_INFO = "https://live.douyin.com/webcast/room/web/enter/?device_platform=webapp&aid=6383&channel=channel_pc_web&pc_client_type=1&version_code=190500&version_name=19.5.0&cookie_enabled=true&screen_width=1920&screen_height=1080&browser_language=zh-CN&browser_platform=Win32&browser_name=Firefox&browser_version=124.0&browser_online=true&engine_name=Gecko&engine_version=122.0.0.0&os_name=Windows&os_version=10&cpu_core_num=12&device_memory=8&platform=PC&web_rid={}&room_id_str={}";

/**
 * DY 直播信息 二类型
 * @type {string}
 */
export const DY_LIVE_INFO_2 = "https://webcast.amemv.com/webcast/room/reflow/info/?type_id=0&live_id=1&sec_user_id=&version_code=99.99.99&app_id=1128&room_id={}";

/**
 * X API
 * @type {string}
 */
export const TWITTER_TWEET_INFO = "https://api.twitter.com/2/tweets?ids={}";

/**
 * XHS 的请求链接
 * @type {string}
 */
export const XHS_REQ_LINK = "https://www.xiaohongshu.com/explore/";

/**
 * Instagram 解析接口（第三方临时接口）
 * ⚠️ 该接口为第三方临时解析服务，非官方接口，随时可能下架或失效，届时需要更换或自建。
 * 用法：在 url 参数中传入 instagram.com 的分享链接（图文 /p/、视频 /reel/ 均可）。
 * 返回 data.noteType: "image" 走图片数组，"video" 走视频直链。
 * @type {string}
 */
export const IG_TEMP_PARSE_API = "https://downloader-api.bhwa233.com/api/parse?url={}";

/**
 * 通用解析的请求链接1（主用）
 * 更新时间：2025-12-15
 * 支持平台：快手、西瓜视频、皮皮搞笑、QQ小世界、抖音动图、皮皮虾、即刻、贴吧等
 * 返回格式：{ data: { url, imageUrl, title } }
 * @type {object}
 */
export const GENERAL_REQ_LINK = {
    link: "http://47.99.158.118/video-crack/v2/parse?content={}",
    sign: 1
};

/**
 * 通用解析的请求链接2
 * 返回格式：{ data: { url, images, title, author } }
 * @type {object}
 */
export const GENERAL_REQ_LINK_2 = {
    link: "https://api.jkyai.top/API/jhspjx.php?url={}",
    sign: 2
};

/**
 * 通用解析的请求链接3
 * 返回格式：{ data: { url, type } }
 * @type {object}
 */
export const GENERAL_REQ_LINK_3 = {
    link: "https://api.yujn.cn/api/pipixia.php?url={}",
    sign: 3
};

/**
 * 通用解析的请求链接4（最慢，放最后）
 * 返回格式：{ data: { url, imgurl } }
 * @type {object}
 */
export const GENERAL_REQ_LINK_4 = {
    link: "https://api.bugpk.com/api/pipixia?url={}",
    sign: 4
};

/**
 * 获取网易云歌曲下载链接
 * @type {string}
 */
export const NETEASE_SONG_DOWNLOAD = "https://neteasecloudmusicapi.vercel.app";

/**
 * 获取网易云歌曲详情
 * 致谢 NeteaseCloudMusicApi：https://gitlab.com/Binaryify/neteasecloudmusicapi
 * @type {string}
 */
export const NETEASE_SONG_DETAIL = "https://neteasecloudmusicapi.vercel.app";

/**
 * 国内网易云服务，如果有大佬可以有闲置的服务器可以到群里赞助
 * 致谢 NeteaseCloudMusicApi：https://gitlab.com/Binaryify/neteasecloudmusicapi
 * @type {string}
 */
export const NETEASE_API_CN = 'http://118.89.80.17:3000';

/**
 * 下载VIP的临时接口
 * 备用：https://api.lolimi.cn/API/wydg/api.php?msg={}&n=1
 * 备用2: http://kilz.top/api/wangyi_music.php?msg={}&n=1
 * @type {string}
 */
export const NETEASE_TEMP_API = "https://www.hhlqilongzhu.cn/api/dg_wyymusic.php?gm={}&n=1&type=json";

/**
 * 下载VIP的临时接口2
 * 备用：https://www.hhlqilongzhu.cn/api/dg_qqmusic.php?gm={}&n=1&type=json
 * @type {string}
 */
export const QQ_MUSIC_TEMP_API = "https://www.hhlqilongzhu.cn/api/dg_QQmusicflac.php?msg={}&n=1&type=json";

/**
 * 下载VIP的临时接口3
 * @type {string}
 */
export const QISHUI_MUSIC_TEMP_API = "https://api.cenguigui.cn/api/qishui/?msg={}&limit=1&type=json&n=1";

/**
 * 单条微博的接口
 * @type {string}
 */
export const WEIBO_SINGLE_INFO = "https://m.weibo.cn/statuses/show?id={}";

/**
 * 微视接口
 * @type {string}
 */
export const WEISHI_VIDEO_INFO = "https://h5.weishi.qq.com/webapp/json/weishi/WSH5GetPlayPage?feedid={}";

/**
 * 番剧搜索链接
 * @type {string}
 */
export const ANIME_SERIES_SEARCH_LINK = "https://ylu.cc/so.php?wd=";

/**
 * 番剧搜索链接2
 * @type {string}
 */
export const ANIME_SERIES_SEARCH_LINK2 = "https://yhdm.one/search?q=";

/**
 * HIBI API
 * @type {string}
 */
export const HIBI_API_SERVICE = "http://115.120.205.58:8080/api"; // 感谢群友: 非酋和东京湾的老船长提供的服务器

/**
 * 小黑盒帖子API
 * @type {string}
 */
export const XHH_BBS_LINK = "https://api.xiaoheihe.cn/bbs/app/link/tree";

/**
 * 小黑盒PC游戏API
 * @type {string}
 */
export const XHH_GAME_LINK = "https://api.xiaoheihe.cn/game/get_game_detail";

/**
 * 小黑盒主机游戏API
 * @type {string}
 */
export const XHH_CONSOLE_LINK = "https://api.xiaoheihe.cn/game/console/get_game_detail";

/**
 * 小黑盒手机游戏API
 * @type {string}
 */
export const XHH_MOBILE_LINK = "https://api.xiaoheihe.cn/game/mobile/get_game_detail";

/**
 * 微信视频号 - 腾讯元宝解析接口
 * 解析分享链接 https://weixin.qq.com/sph/xxx，返回 playable_url（含 token/eid）
 * 需要腾讯元宝 Web 端 Cookie 鉴权，参考：https://github.com/ltaoo/wx_channels_download
 * @type {string}
 */
export const WXCHANNEL_YUANBAO_PARSE = "https://yuanbao.tencent.com/api/weixin/get_parse_result";

/**
 * 微信视频号 - feed 详情接口
 * 通过 token(generalToken) + eid(exportId) 获取视频地址、作者、互动数据等
 * @type {string}
 */
export const WXCHANNEL_FEED_INFO = "https://channels.weixin.qq.com/finder-preview/api/feed/get_feed_info";

/**
 * 微信文章解析 - 腾讯元宝对话接口
 * 通过元宝 Web 端对话接口让元宝抓取并总结微信文章（mp.weixin.qq.com）链接
 * 与视频号解析共用同一个元宝 Cookie（weixinChannelYuanbaoCookie）
 * 接口路径形如 /api/chat/{chatId}，{chatId} 由 conversation/create 接口创建
 * payload 格式参考：https://github.com/chenwr727/yuanbao-free-api
 * @type {string}
 */
export const YUANBAO_CHAT = "https://yuanbao.tencent.com/api/chat/";

/**
 * 微信文章解析 - 腾讯元宝会话管理接口
 * 新建会话：POST /api/user/agent/conversation/create，返回 { id: chatId }
 * 删除会话：POST /api/user/agent/conversation/v1/clear，body 含 conversationIds 数组
 * 切换模型：POST /api/user/agent/conversation/updateModel，初始化会话模型
 * @type {string}
 */
export const YUANBAO_CONVERSATION_CREATE = "https://yuanbao.tencent.com/api/user/agent/conversation/create";
export const YUANBAO_CONVERSATION_CLEAR = "https://yuanbao.tencent.com/api/user/agent/conversation/v1/clear";
export const YUANBAO_CONVERSATION_UPDATE_MODEL = "https://yuanbao.tencent.com/api/user/agent/conversation/updateModel";

/**
 * TOOL_CALL 爬虫工具
 * 用于Kimi模型Tool-Calling的爬虫工具
 * 当Kimi模型判断需要从网页获取信息时，会调用此工具。
 */
export const CRAWL_TOOL = {
    type: "function",
    function: {
        name: "crawl",
        description: "根据网站地址（URL）获取网页内容。",
        parameters: {
            type: "object",
            required: ["url"],
            properties: {
                url: {
                    type: "string",
                    description: "需要获取内容的网站地址（URL），通常情况下从搜索结果中可以获取网站的地址。"
                }
            }
        }
    }
};
