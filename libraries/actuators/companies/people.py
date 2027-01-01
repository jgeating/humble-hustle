"""Names of people that common/privacy.py misses in company files: a role in another language beside a name, a byline or a speaker in a
document title, a Chinese, Korean or Western name standing on its own, a user name. The repository is public: a file says "the founder".

    found(obj)   -> sorted names, each as it stands in the text        redact(obj) -> the same object with every such name replaced by "(name left out)"
The rules know surnames and first names, never a particular person. What they wrongly take for a person goes in FIRMS, which holds companies only.
"""
import re

OUT = "(name left out)"
HAN = r"[\u4e00-\u9fff]"
# the commonest Chinese surnames; a character after them only counts as a given name beside a role
SUR = "王李张刘陈杨黄赵吴周徐孙马朱胡郭何林高罗郑梁谢宋唐许韩邓冯曹彭曾肖田董潘袁蔡蒋余于杜叶程魏苏吕丁任卢姚沈姜崔钟谭陆汪范廖石贾韦夏付方邹熊白孟秦邱侯江尹薛闫雷龙黎史陶贺毛郝顾龚邵万覃武钱戴严莫孔向汤左欧阳游俞裴柯聂赖柳甘祝尤庞樊殷牛温季阮闵涂"
ROLE = r"(?:联合创始人|创始人|创办人|法定代表人|法人代表|实际控制人|实控人|控股股东|董事长|副董事长|总经理|副总经理|总裁|副总裁|首席执行官|首席技术官|首席科学家|总工程师|技术总监|董秘|董事会秘书|掌门人|负责人|合伙人|研究员|教授|院士|博士|代表取締役|社長|会長)"
TITLE = r"(?:先生|女士|教授|博士|院士|老师|董事长|总经理|总裁|创始人|社長|会長|氏)"
STOP = "公司集团的在为是与及兼等有将表示介绍认为和於于持任对"                # a word that goes on, not a given name
GIVEN = rf"[{SUR}](?:(?![{STOP}]){HAN}){{1,2}}"
CHINESE = [re.compile(rf"{ROLE}[\s,，:：、为是]?({GIVEN})(?![\u4e00-\u9fff])"),
           re.compile(rf"{ROLE}[\s,，:：]?({GIVEN})(?=先生|女士|教授|博士|院士|表示|介绍|认为|直接|间接|持有|持股|指出|透露|告诉|说|称|在|及|与|和|等|的|之|为)"),
           re.compile(rf"(?:专访|对话|访谈|独家对话)[\s:：|]?(?:\S{{0,12}}?{ROLE})?[\s:：]?({GIVEN})(?![\u4e00-\u9fff])"),
           re.compile(rf"(?<!{HAN})({GIVEN}){TITLE}"), re.compile(rf"(?:股东|自然人|由|向)({GIVEN})(?=先生|女士|持有|持股|控制|创立|创办)")]
KSUR = "김이박최정강조윤장임한오서신권황안송류전홍고문양손배백허유남심노하곽성차주우구민"
KOREAN = [re.compile(rf"(?:대표이사|대표|회장|사장|부사장|교수|소장|창업자)\s?([{KSUR}][\uac00-\ud7af]{{2}})(?![\uac00-\ud7af])"), re.compile(rf"(?<![\uac00-\ud7af])([{KSUR}][\uac00-\ud7af]{{2}})\s?(?:대표|회장|사장|부사장|교수|소장)(?![\uac00-\ud7af]{{2}})")]

# pinyin: a surname and a given name made of Chinese syllables, in either order
PSUR = "Wang|Mao|Jin|Li|Zhang|Liu|Chen|Yang|Huang|Zhao|Wu|Zhou|Xu|Sun|Ma|Zhu|Hu|Guo|He|Lin|Gao|Luo|Zheng|Liang|Xie|Song|Tang|Han|Deng|Feng|Cao|Peng|Zeng|Xiao|Tian|Dong|Pan|Yuan|Cai|Jiang|Yu|Du|Ye|Cheng|Wei|Su|Lu|Lv|Ding|Ren|Yao|Shen|Cui|Zhong|Tan|Fan|Liao|Shi|Jia|Xia|Fu|Fang|Zou|Xiong|Bai|Meng|Qin|Qiu|Hou|Yin|Xue|Yan|Lei|Long|Tao|Hao|Gu|Gong|Shao|Wan|Qian|Dai|Mo|Kong|Ouyang|Kwok|Wong|Chan|Cheung|Leung|Lau|Ng|Yeung"
SYL = r"(?:[bpmfdtnlgkhjqxrzcswy]|zh|ch|sh)?(?:iang|iong|uang|ang|eng|ing|ong|ian|iao|uai|uan|an|en|in|un|ai|ei|ao|ou|ia|ie|iu|ua|ui|uo|ue|a|e|i|o|u|v)"
PIN = rf"(?i:{SYL}(?:['-]?{SYL})?)"
PINYIN = re.compile(rf"(?<![\w-])(?:(?:{PSUR}) (?=[A-Z]){PIN}|(?=[A-Z]){PIN} (?:{PSUR}))(?![\w-])")
TOWNS = "China|Shanghai|Beijing|Shenzhen|Guangzhou|Dongguan|Hangzhou|Ningbo|Suzhou|Wuxi|Changzhou|Nanjing|Wuhan|Chengdu|Zhejiang|Jiangsu|Guangdong|Hubei|Sichuan|Shandong|Hunan|Anhui|Fujian|Henan|Hebei|Jiangxi|Taizhou|Wenzhou|Foshan|Zhuhai|Huizhou|Zhongshan|Taiwan|Hong|Kong|Yunnan|Hainan|Shanxi|Shaanxi|Gansu|Guizhou|Jilin|Liaoning|Tianjin|Chongqing|Dalian|Xian|Hefei|Qingdao|Jinan|Kunshan|Jiaxing|Shaoxing|Huzhou|Xiamen|Nantong|Yancheng|Yangzhou|Taicang|Zhangjiagang"

FIRST = "Aaron|Anton|Atilla|Attila|Sören|Søren|Radosław|Jimmy|Jerry|Justin|Brandon|Ben|Bart|Bastian|Björn|Bruno|Cédric|Dirk|Dmitri|Dmitry|Emma|Felix|Franz|Fritz|Georg|Guido|Hannes|Helen|Igor|Ingo|Jakob|Jorge|Katrin|Kurt|Laurent|Leo|Leon|Lucas|Magnus|Marc|Marcel|Marcus|Mathias|Moritz|Nina|Norbert|Olaf|Pavel|Petra|Piotr|Rafael|Sergei|Sergey|Silvia|Sophie|Steffen|Sylvain|Thierry|Thorsten|Torsten|Tomasz|Valentin|Viktor|Vladimir|Volker|Wayne|Alan|Albert|Alex|Alexander|Alfred|Alice|Allen|Andre|Andrea|Andreas|Andrew|Anna|Anthony|Antonio|Arthur|Barbara|Benjamin|Bernard|Bernd|Bill|Bob|Brett|Brian|Bruce|Carl|Carlo|Carlos|Carol|Charles|Chris|Christian|Christoph|Christopher|Claude|Craig|Dan|Daniel|David|Dennis|Dieter|Dominik|Donald|Doug|Douglas|Edward|Elena|Elizabeth|Emily|Eric|Erik|Ernst|Eugene|Florian|Francesco|Frank|François|Fred|Frederick|Gary|Geoffrey|George|Gerald|Gerhard|Giovanni|Giuseppe|Greg|Gregory|Günter|Günther|Hans|Harald|Harry|Heinz|Helmut|Henry|Hiroshi|Akira|Haruki|Hideki|Kazuo|Kenji|Koji|Makoto|Masahiro|Masato|Minoru|Satoshi|Shigeru|Shinji|Takeshi|Tetsuo|Yasuo|Yoshio|Yuki|Holger|Howard|Hugh|Ian|Ivan|Jack|Jakub|James|Jan|Jane|Jason|Jean(?:-[A-Z][a-zç]+)?|Jeff|Jeffrey|Jennifer|Jens|Jeremy|Jessica|Jim|Joachim|Joe|Johann|Johannes|John|Jonathan|Jörg|José|Joseph|Josh|Joshua|Juan|Julia|Julian|Jürgen|Karl|Kate|Keith|Ken|Kenneth|Kevin|Klaus|Kyle|Larry|Lars|Laura|Lisa|Lorenzo|Louis|Luca|Luigi|Lukas|Luke|Manfred|Marco|Maria|Mario|Mark|Markus|Martin|Mary|Matt|Matteo|Matthew|Matthias|Michael|Michel|Miguel|Mike|Nathan|Nicholas|Nick|Nicolas|Nils|Oliver|Olivier|Oscar|Otto|Paolo|Pascal|Patrick|Paul|Pedro|Peter|Phil|Philip|Philipp|Philippe|Pierre|Rachel|Rainer|Ralf|Raymond|Reinhard|Richard|Rob|Robert|Roberto|Roger|Roland|Rolf|Ron|Ronald|Rudolf|Russell|Ryan|Sam|Samuel|Sandra|Sarah|Scott|Sean|Sebastian|Simon|Stefan|Stefano|Stephan|Stephen|Steve|Steven|Susan|Sven|Takashi|Terry|Theodor|Thomas|Tim|Timothy|Tobias|Todd|Tom|Tony|Ulrich|Uwe|Victor|Vincent|Walter|Werner|Wilhelm|William|Willi|Wolfgang|Yves|Zach"
KOREA = re.compile(r"(?<![\w-])(?:(?:Kim|Lee|Park|Choi|Jung|Jeong|Kang|Cho|Yoon|Jang|Lim|Oh|Seo|Shin|Kwon|Hwang|Ahn|Song|Ryu|Hong|Bae|Baek|Heo|Nam|Noh|Koo|Min) [A-Z][a-z]+-[a-z]+|[A-Z][a-z]+-[a-z]+ (?:Kim|Lee|Park|Choi|Jung|Jeong|Kang|Cho|Yoon|Jang|Kwon|Hwang|Ahn|Ryu))(?![\w-])")
UP = r"[A-ZÀ-ÞŁŚŻŹĆŃ][^\W\d_]{2,}"
WEST = re.compile(rf"(?<![\w&-])(?:{FIRST})(?: [A-Z]\.)? (?:(?:von|van|de|der|di|da|del) )?{UP}(?!\w)")
MR = re.compile(rf"\b(?:Mr|Mrs|Ms|Dr|Prof|Herr|Frau|Sig)\.? (?:(?:Dr|Ing)\.? )*({UP}(?:[ -]{UP})?)")
ROLES = re.compile(rf"\b(?i:gesch[äa]ftsf[üu]hrer(?:in)?|inhaber(?:in)?|g[ée]rant|fondateur|pr[ée]sident|directeur(?: g[ée]n[ée]ral)?|direttore|amministratore(?: delegato)?|fondatore|presidente|fundador|director general|prezes|za[łl]o[żz]yciel|(?:founded|started|created|set up|invented|designed|written)(?:,? (?:in )?(?:[a-z]+\.? )?(?:\d\d?, )?\d{{4}})? by|(?:assistant |deputy )?(?:gm|vp)|(?:marketing|brand|project|team|product|sales|research) (?:lead|head|manager)|(?-i:[Hh]ead of (?:[A-Z][\w&-]+ ){{1,3}})|headed by|engineer|professor|researcher|interview with)s?\b[\s:,]*({UP} (?:[A-Z]\. )?{UP})(?!\w)")
PAPER = re.compile(rf"(?<![\w&-])({UP}(?:, {UP})*(?:,? (?:&|and) {UP})?) et al\b|\b(?i:thesis|dissertation)\b[^()]*\(({UP}), (?:19|20)\d\d\)|^({UP}(?:, {UP})* (?:&|and) {UP}(?= \([^)]*(?i:universit))|{UP}(?:, {UP})+ & {UP}(?=,))")      # authors by surname only: "Muster et al., ...", a thesis "(Muster, 2017)"
REPO = re.compile(r"(?<![\w./@-])([a-z]+\d{2,}(?:-[a-z]+)?)/(?=[A-Za-z][\w.-]*[A-Za-z_-]{2})")                       # "abc2020/some-tool": the account of one person, by its number
USER = re.compile(r"(?<![\w/])u/[\w-]{3,}|\b(?:user|username|poster|reviewer) [\"'“‘]?(@?[a-z][\w-]*\d[\w-]*|@[\w-]{3,}|[A-Za-z]+_[\w-]+)")
HANDLES = re.compile(r"\b(?:developers?|integrators?|contributors?|users?) \(([^()]*)\)")                                     # account names listed after such a word
HANDLE = re.compile(rf"(?<![\w./-])(?:[a-z][a-z_-]*\d[\w-]*|[a-z]{{5,}}(?= [A-Z][a-z]+ )|[a-z]+-ai(?= ))(?![\w.])")
PINHANDLE = re.compile(rf"\(((?=[a-z]{{11,}}\))(?:{SYL}){{4,6}})\)")                                                            # "(qiusuoxiaoshen)"
LIST = re.compile(rf"{UP}(?: [A-Z]\.)?(?: {UP}){{1,2}}(?:(?:, and |, | and | & ){UP}(?: [A-Z]\.)?(?: {UP}){{1,2}})+")     # "A B, C D and E F": two known names make the rest names too
FIRMWORD = re.compile(r"(?i)^[\s,-]*(?:& Co\b|GmbH|AG\b|KG\b|SE\b|Inc\b|Ltd|LLC|Co\b|Corp|S\.?p\.?A|S\.?r\.?l|Group|Company|Motors?\b|Robot|Technolog|Electr|Industr|Machine|Gear|Drive|Actuat|Automation|Tool|Universit|Institut|College|Systems?\b|Precision|Pr[äa]zision|Aerospace|Aviation|Engineering|Medical|Space|Cent(?:er|re)|Foundation|Award|Hospital|Airport|Town|County|City|Province|Holding|International|Products|Control|Bros|Brothers|Sons|Partners|Capital|Investment|Securities|Ventures|Fund\b|Bearing|Humanoid|Dexterous|Joint|Spezial|[A-Z][a-z]+ GmbH)|^ (?-i:(?!FNU)[A-Z]{2,4}\b)")
STREET = re.compile(r"(?i)\b(?:avenue|strada|via|rue|calle|corso|viale|stra[sß]e|platz|str\.)\s*$"), re.compile(r"^ (?:Dr|St|Rd|Ave|Blvd|Way|Lane|Street|Road|Avenue|Drive|Platz|Stra[sß]e)\b")
# companies, places and products that look like people; never add a person here
FIRMS = {"Ryan AbilityLab", "Jin Gong", "Carl Zeiss", "Max Planck", "Wilhelm Fischer", "Wilhelm Julius", "Joe Boxer", "Scott Lumen", "Aston Martin", "Martin Valhalla", "Langdi Fan", "Li Ming", "Ta Liang", "Hua Yuan", "Lin Yin", "Dong Nai", "Ha Long", "Ha Noi", "Hai Duong", "Lau Fan", "Tianyi Zheng", "Shan Dong", "Wenshan Li", "Anton Paar", "Ultium Cells"}


def _spans(s):
    for rx in (*CHINESE, *KOREAN):
        for m in rx.finditer(s):
            yield m.span(1)
    for m in PINYIN.finditer(s):
        if not re.search(rf"\b(?:{TOWNS})\b", m[0]):
            yield m.span()
    for m in WEST.finditer(s):
        if not FIRMWORD.match(" " + m[0].split(" ", 1)[1]):
            yield m.span()
    for rx in (MR, ROLES):
        for m in rx.finditer(s):
            if not any(FIRMWORD.match(" " + w) for w in m[1].split()) and not re.match(r"Suite|Unit", m[1]):
                yield m.span(1)
    for m in KOREA.finditer(s):
        if not m[0].startswith("Hong Kong-"):
            yield m.span()
    for m in PAPER.finditer(s):
        g = m[1] or m[2] or m[3]
        if not (m[1] and re.search(r"[A-Z]\w+ $", s[:m.start()])) and not any(FIRMWORD.match(" " + w) for w in re.findall(UP, g)) and not re.search(rf"\b(?:{TOWNS})\b", g):
            yield next(m.span(i) for i in (1, 2, 3) if m[i])
    for m in REPO.finditer(s):
        if "GitHub" in s:
            yield m.span(1)
    for m in HANDLES.finditer(s):
        yield from ((m.start(1) + h.start(), m.start(1) + h.end()) for h in HANDLE.finditer(m[1]))
    for m in PINHANDLE.finditer(s):
        yield m.span(1)
    for m in USER.finditer(s):
        yield m.span(1) if m[1] else m.span()


def spans(s):
    hit = {(a, b) for a, b in _spans(s) if s[a:b] not in FIRMS and not re.search(r"\d [NSEW]?\.? ?[A-Z]\w+ (?:Way|Drive|Court|Lane)$", s[:b]) and not FIRMWORD.match(s[b:]) and not STREET[0].search(s[:a]) and not STREET[1].match(s[b:])}
    for m in LIST.finditer(s):
        if sum(m.start() <= a and b <= m.end() for a, b in hit) > (-1 if re.search(r"(?i)(?:engineers|researchers|authors|founders|scientists|students) \(?$", s[:m.start()]) else 1):
            at = m.start()
            for x in re.split(r"(, and |, | and | & )", m[0]):
                if re.match(UP, x) and not any(FIRMWORD.match(" " + w) for w in x.split()) and not any(a < at + len(x) and at < b for a, b in hit):
                    hit.add((at, at + len(x)))
                at += len(x)
    return sorted(h for h in hit if not any(h != g and g[0] <= h[0] and h[1] <= g[1] for g in hit))


def texts(x):
    """Every string a reader sees: links are left out, since an address cannot be reworded."""
    if isinstance(x, str):
        yield re.sub(r"https?://\S+", lambda m: " " * len(m[0]), x)
    elif isinstance(x, (list, dict)):
        for y in x.values() if isinstance(x, dict) else x:
            yield from texts(y)


def found(obj):
    return sorted({s[a:b] for s in texts(obj) for a, b in spans(s)})


def redact(x):
    """What a build prints: the same text without the names. Links stay as they are."""
    if isinstance(x, list):
        return [redact(y) for y in x]
    if isinstance(x, dict):
        return {k: redact(y) for k, y in x.items()}
    if not isinstance(x, str) or re.match(r"https?://\S+$", x):
        return x
    for a, b in reversed(spans(next(texts(x)))):
        x = x[:a] + (OUT[1:-1] if x[:a].count("(") > x[:a].count(")") else OUT) + x[b:]      # no bracket inside a bracket
    return x
