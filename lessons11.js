(()=>{const P=a=>a.map(x=>`<p>${x}</p>`).join("");
const plan=t=>[["0–10",t],["10–30","Шинэ онол"],["30–50","Багш код бичиж үзүүлнэ"],["50–75","Бие даалт: дасгал"],["75–85","Алдаа засах"],["85–90","Дүгнэлт, гэрийн даалгавар"]];
const E3="Хялбар",M="Дунд",H="Ахисан",S="\nplt.show()",np="import numpy as np\n",pd="import pandas as pd\n",df=pd+`df = pd.DataFrame({"name": ["Бат","Сараа","Нараа"], "score": [78,92,85], "group": ["A","B","A"]})\n`;
const hw=(a,b)=>P([`<b>1.</b> ${a}`,`<b>2.</b> ${b}`,"<b>Үнэлгээ (10 оноо):</b> код 4, зөв боловсруулалт 2, график 2, дүгнэлт 2.","<b>Шалгах заавар:</b> Run хийлгэж, нэг мөрийг өөрчлүүлэн юу болохыг таалга."]);
LESSONS.push({id:11,title:"NumPy ба математик функцийн график",level:"Дунд",min:90,
intro:P(["<b>Зорилго:</b> массиваар тооцож функц зурах.","<b>Суралцах зүйл:</b> array, linspace, sin, вектор тооцоо.","<b>Өмнөх мэдлэг:</b> list, plot().","<b>Чадвар:</b> y = f(x) графикийг бие даан зурах.","<code>pip install numpy</code>"]),
theory:P(["Array (массив) дээрх үйлдэл элемент бүрт зэрэг хийгдэнэ.","linspace(эхлэл, төгсгөл, тоо) жигд зайтай цэгүүд үүсгэнэ.","<b>Жишээ:</b> хадгаламжийн өсөлт, долгион.","<b>Анхаар:</b> цэг цөөн бол муруй эвдэрхий харагдана. Хэмжсэн цөөн өгөгдлийг гөлгөр функц мэт зурж болохгүй."]),
plan:plan("plot() ба list comprehension"),
teach:["[1,2,3]*2 ба np.array([1,2,3])*2-ын үр дүнг таалга.","linspace-ийн цэгийг 5, 20, 200 болгож үзүүл.","Асуу: «x сөрөг үед sqrt юу болох вэ?»"],
code:`import numpy as np
import matplotlib.pyplot as plt
x = np.linspace(-5, 5, 200)
y = x ** 2
plt.plot(x, y, label="y = x²")
plt.axhline(0, color="gray")
plt.axvline(0, color="gray")
plt.legend()
plt.show()`,
lines:["NumPy-г np гэж дуудна.","pyplot.","-5-аас 5 хүртэл 200 цэг.","Бүх элементийг квадрат зэрэгт дэвшүүлнэ.","Муруй зурна.","X тэнхлэгийн шугам.","Y тэнхлэгийн шугам.","Нэрийг харуулна.","Харуулна."],
errors:[["list ** 2 TypeError","np.array болго."],["Эвдэрхий муруй","linspace-ийн цэгийг олшруул."],["nan анхааруулга","sqrt, log-ийн тодорхойлогдох мужийг шалга."]],
ex:[[E3,"[1,2,3]-ыг 10-аар үржүүл.","[10 20 30]","np.array",np+`print(np.array([1,2,3]) * 10)`],[E3,"0–10 хооронд 5 цэг.","0, 2.5 … 10","linspace",np+`print(np.linspace(0, 10, 5))`],[E3,"y=2x+1 зур.","Шулуун","x массив",np+`x = np.linspace(0, 5, 50)\nplt.plot(x, 2*x + 1)`+S],[M,"sin ба cos-ыг нэг дор зур.","2 долгион","np.sin, np.cos",np+`x = np.linspace(0, 2*np.pi, 200)\nplt.plot(x, np.sin(x), label="sin")\nplt.plot(x, np.cos(x), label="cos")\nplt.legend()`+S],[M,"1 сая ₮ сарын 1%-аар 24 сар өсөхийг зур (жишээ).","Өсөх муруй","**",np+`m = np.arange(25)\nplt.plot(m, 1_000_000 * 1.01 ** m)`+S],[H,"y=x³−3x-ийн хамгийн их утгыг [0,2] дээр ол.","2.0","max()",np+`x = np.linspace(0, 2, 201)\nprint((x**3 - 3*x).max())`]],
quiz:[["print(np.array([1,2])*2) ?",["[2 4]","[1,2,1,2]","Алдаа"],0,"Элемент бүр."],["print([1,2]*2) ?",["[2, 4]","[1, 2, 1, 2]","Алдаа"],1,"List давтагдана."],["linspace-ийн 3 дахь аргумент?",["Алхам","Цэгийн тоо","Өнгө"],1,"Тоо."],["print(len(np.arange(5)))",["4","5","6"],1,"0–4."],["print(3**2)",["6","9","5"],1,"Зэрэг."],["Алдааг ол: np.linspace(0,1) гэхэд «np is not defined»",["import дутсан","Тоо буруу","show алга"],0,"import numpy as np."],["Функцийн муруйд тохирох?",["Line","Pie","Bar"],0,"Тасралтгүй."],["np.pi юу вэ?",["π","e","∞"],0,"π"],["print(np.array([1,4,9]).max())",["1","9","14"],1,"Их нь 9."],["Муруйг гөлгөр болгох?",["Цэг олшруулах","linewidth","grid"],0,"Цэг."]],
hw:hw("y = |x| ба y = x² / 5-ыг нэг дор зур.","Хадгаламжийн 1%, 2%-ийн өсөлтийг харьцуул."),
hwKey:np+`x = np.linspace(-5, 5, 201)\nplt.plot(x, np.abs(x)); plt.plot(x, x**2/5)\nplt.show()\nm = np.arange(25)\nfor r in [1.01, 1.02]:\n    plt.plot(m, r**m, label=r)\nplt.legend()`+S},
{id:12,title:"Графикийн дизайн, өнгө, фонт, тэмдэглэгээ",level:"Дунд",min:90,
intro:P(["<b>Зорилго:</b> графикийг ойлгомжтой болгох.","<b>Суралцах зүйл:</b> style, fontsize, annotate, spines.","<b>Өмнөх мэдлэг:</b> line, bar.","<b>Чадвар:</b> гол санааг нэг харахад хүргэх загвар гаргах."]),
theory:P(["Өнгө утга илэрхийлэх ёстой: гол зүйлийг тод, бусдыг саарал.","Гарчиг дүгнэлт хэлж болно. Илүү хүрээ, тор, 3D эффектээс зайлсхий.","<b>Жишээ:</b> тайланд борлуулалт хамгийн их сарыг тодруулах.","Улаан, ногооноор л ялгавал зарим хүн ялгахгүй тул шошго нэм."]),
plan:plan("Графикийн элементүүд"),
teach:["Замбараагүй график үзүүлээд юуг нь хасахыг асуу.","Нэг өөрчлөлт хийх бүрт «илүү ойлгомжтой болсон уу?» гэж асуу.","Сурагчид хосоороо бие биеийнхээ графикийг 5 секунд хараад санааг нь хэлнэ."],
code:`import matplotlib.pyplot as plt
m = ["9-р", "10-р", "11-р"]
v = [120, 190, 140]
fig, ax = plt.subplots(figsize=(7, 4))
ax.bar(m, v, color=["gray", "royalblue", "gray"])
ax.set_title("10-р сарын борлуулалт хамгийн өндөр (жишээ)", fontsize=13)
ax.annotate("190 сая ₮", (1, 190), ha="center", va="bottom")
ax.spines[["top", "right"]].set_visible(False)
ax.set_ylim(0, 220)
plt.show()`,
lines:["pyplot.","Сарууд.","Утгууд.","fig бүтэн зураг, ax зурах талбай.","Гол багана өнгөтэй, бусад нь саарал.","Дүгнэлт бүхий гарчиг; fontsize хэмжээ.","Тайлбар бичнэ; ha, va зэрэгцүүлэлт.","Илүү хүрээг нууна.","Дээд зай үлдээнэ.","Харуулна."],
errors:[["ax.title('...') алдаа","ax.set_title() ашигла."],["Тэмдэглэгээ тасарна","ylim-ээр зай гарга."],["Хэт олон өнгө","Нэг онцлох өнгө хангалттай."]],
ex:[[E3,"Гарчгийг 16 фонттой болго.","Том гарчиг","fontsize",`plt.plot([1,2])\nplt.title("Өсөлт", fontsize=16)`+S],[E3,"Тасархай шугам зур.","Тасархай","linestyle",`plt.plot([1,3,2], linestyle="--")`+S],[E3,"ggplot загвар хэрэглэ.","Өөр загвар","style.use",`plt.style.use("ggplot")\nplt.plot([1,3,2])`+S],[M,"Дээд цэг дээр сумтай тайлбар тавь.","Сум","arrowprops",`plt.plot([1,5,2])\nplt.annotate("Оргил", (1,5), xytext=(1.4,4.5), arrowprops={"arrowstyle":"->"})`+S],[M,"Дээд, баруун хүрээг нуу.","2 хүрээ","spines",`fig, ax = plt.subplots()\nax.plot([1,2])\nax.spines[["top","right"]].set_visible(False)`+S],[H,"Хамгийн их баганыг автоматаар тодруулж 200 dpi-ээр хадгал.","PNG","index, savefig(dpi=)",`v = [3,8,5]\nc = ["gray"]*3\nc[v.index(max(v))] = "royalblue"\nplt.bar(["А","Б","В"], v, color=c)\nplt.savefig("top.png", dpi=200)`]],
quiz:[["Онцлох арга?",["Бүгдийг тод өнгөтэй","Нэгийг тод, бусдыг саарал","3D"],1,"Ялгарал."],["Тайлбар тавих функц?",["annotate","comment","note"],0,"annotate"],["Тасархай шугам?",['"--"','"o"','"s"'],0,"--"],["Алдааг ол: ax.title(\"А\")",["set_title хэрэгтэй","Хашилт","ax буруу"],0,"set_title"],["dpi юу вэ?",["Нягтрал","Өнгө","Фонт"],0,"Инч дэх цэг."],["Өнгөнөөс гадна юугаар ялгах вэ?",["Шошго, шугамын хэв","Сүүдэр","3D"],0,"Хүртээмж."],["print([\"gray\"]*2)",["['gray', 'gray']","graygray","Алдаа"],0,"List давтана."],["Гарчиг юу хэлэх нь дээр вэ?",["Гол дүгнэлт","Файлын нэр","Код"],0,"Дүгнэлт."],["print([3,8,5].index(8))",["0","1","8"],1,"1"],["Хоёр тоон хувьсагчийн хамаарал?",["Scatter","Pie","Bar"],0,"Scatter."]],
hw:hw("Өмнөх нэг графикаа дахин загварчилж өмнөх, дараахыг харьцуул.","Өөрчлөлт бүрийн шалтгааныг бич."),
hwKey:`fig, ax = plt.subplots()\nax.plot([60,68,81], color="royalblue", marker="o")\nax.set_title("Дүн тогтмол өссөн (жишээ)")\nax.spines[["top","right"]].set_visible(False)`+S},
{id:13,type:"bar",title:"Pandas: CSV ба Excel унших",level:"Дунд",min:90,
intro:P(["<b>Зорилго:</b> файлаас өгөгдөл уншиж зурах.","<b>Суралцах зүйл:</b> DataFrame, read_csv, read_excel, head.","<b>Өмнөх мэдлэг:</b> dict, bar.","<b>Чадвар:</b> багана сонгож график гаргах.","<code>pip install pandas openpyxl</code>"]),
theory:P(["DataFrame бол мөр, баганатай хүснэгт.","CSV энгийн текст, Excel (.xlsx) олон sheet-тэй байж болно.","<b>Жишээ:</b> ангийн дүнгийн файл (datasets/students.csv).","<b>Анхаар:</b> уншмагц head(), dtypes-ээр шалга."]),
plan:plan("Dictionary ба list"),
teach:["Хүснэгтийн мөр, баганыг заалга.","Файл .py-тэй нэг хавтаст байхыг үзүүл.","Асуу: «Файл олдохгүй бол эхлээд юуг шалгах вэ?»"],
code:`import pandas as pd
import matplotlib.pyplot as plt
data = {"name": ["Бат", "Сараа"], "score": [78, 92]}
pd.DataFrame(data).to_csv("students.csv", index=False)
df = pd.read_csv("students.csv")
print(df.head())
plt.bar(df["name"], df["score"])
plt.title("Дүн (жишээ өгөгдөл)")
plt.show()`,
lines:["pandas-г pd гэж дуудна.","pyplot.","Жишээ өгөгдөл.","Дасгалд зориулж CSV үүсгэнэ; index=False дугаар бичихгүй.","Файлыг уншина.","Эхний мөрүүдийг шалгана.","2 баганыг x, y болгоно.","Гарчиг.","Харуулна."],
errors:[["FileNotFoundError","Файлын нэр, ажиллаж буй хавтсыг шалга."],["KeyError","df.columns-оор баганын нэрийг шалга."],["Монгол үсэг эвдрэх","encoding=\"utf-8-sig\" туршиж үз."],["Missing openpyxl","pip install openpyxl."]],
ex:[[E3,"Хүснэгтийн хэмжээг хэвлэ.","(3, 3)","shape",df+`print(df.shape)`],[E3,"score баганыг хэвлэ.","78, 92, 85",'df["score"]',df+`print(df["score"])`],[E3,"Дундаж дүн.","85.0","mean()",df+`print(df["score"].mean())`],[M,"80-аас дээш дүнтэйг шүү.","Сараа, Нараа","boolean filter",df+`print(df[df["score"] > 80])`],[M,"Дүнг эрэмбэлж зур.","Эрэмбэлсэн bar","sort_values",df+`s = df.sort_values("score")\nplt.bar(s["name"], s["score"])`+S],[H,"Excel-д бичээд уншиж бүлгийн дундаж зур.","A 81.5, B 92","to_excel, groupby",df+`df.to_excel("s.xlsx", index=False)\ng = pd.read_excel("s.xlsx").groupby("group")["score"].mean()\nplt.bar(g.index, g.values)`+S]],
quiz:[["CSV унших?",["read_csv","open_csv","load"],0,"read_csv"],["Excel унших?",["read_xls_file","read_excel","excel()"],1,"read_excel"],["head() анхдагчаар хэдэн мөр?",["3","5","10"],1,"5"],["DataFrame гэж?",["Хүснэгт","График","Функц"],0,"Хүснэгт."],["Алдааг ол: df[score]",["Хашилт дутсан","df буруу","Хаалт"],0,'df["score"]'],["print(pd.Series([2,4]).mean())",["3.0","6","2"],0,"3.0"],["index=False юу хийх вэ?",["Мөрийн дугаар бичихгүй","Баганыг устгана","Эрэмбэлнэ"],0,"Дугааргүй."],["Баганын нэрс?",["df.columns","df.names","df.cols()"],0,"columns"],["print(len(pd.DataFrame({\"a\":[1,2,3]})))",["1","3","4"],1,"3 мөр."],["Бүлгийн дундаж харьцуулах?",["Bar","Scatter","Histogram"],0,"Ангилал."]],
hw:hw("Өөрийн зарлагын CSV үүсгэж уншин зур (хувийн мэдээлэл бүү оруул).","Төрөл бүрийн нийлбэрийг гарга."),
hwKey:pd+`pd.DataFrame({"type":["Хоол","Унаа","Хоол"], "sum":[12,5,8]}).to_csv("z.csv", index=False)\ng = pd.read_csv("z.csv").groupby("type")["sum"].sum()\nplt.bar(g.index, g.values)`+S});
})();
