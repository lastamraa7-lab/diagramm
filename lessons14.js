(()=>{const P=a=>a.map(x=>`<p>${x}</p>`).join("");
const plan=t=>[["0–10",t],["10–30","Шинэ онол"],["30–50","Багш код бичиж үзүүлнэ"],["50–75","Бие даалт: дасгал"],["75–85","Алдаа засах"],["85–90","Дүгнэлт, гэрийн даалгавар"]];
const E3="Хялбар",M="Дунд",H="Ахисан",S="\nplt.show()",pd="import pandas as pd\nimport numpy as np\n",sn="import seaborn as sns\n";
const d=pd+`df = pd.DataFrame({"a": [1, np.nan, 3, 3], "g": ["x", "y", "x", "x"]})\n`;
const hw=(a,b)=>P([`<b>1.</b> ${a}`,`<b>2.</b> ${b}`,"<b>Үнэлгээ (10 оноо):</b> код 4, зөв боловсруулалт 2, график 2, дүгнэлт 2.","<b>Шалгах заавар:</b> Run хийлгэж, шийдвэр бүрийнх нь шалтгааныг асуу."]);
LESSONS.push({id:14,type:"bar",title:"Өгөгдөл цэвэрлэх, шинжлэх",level:"Ахисан",min:90,
intro:P(["<b>Зорилго:</b> дутуу, давхардсан, буруу төрлийн өгөгдлийг засах.","<b>Суралцах зүйл:</b> isna, fillna, drop_duplicates, to_numeric, groupby.","<b>Өмнөх мэдлэг:</b> DataFrame.","<b>Чадвар:</b> цэвэрлэсэн шийдвэрээ тайлбарлаж график гаргах."]),
theory:P(["Бохир өгөгдлөөс буруу дүгнэлт гарна.","<b>Жишээ:</b> дэлгүүрийн бүртгэлд нэг гүйлгээ хоёр удаа орох, тоо текстээр бичигдэх.","Дутуу утгыг устгах уу, нөхөх үү гэдэг нөхцөлөөс шалтгаална. 0-ээр нөхвөл дундаж гажна.","Эх өгөгдлөө үргэлж хадгал."]),
plan:plan("read_csv, head()"),
teach:["Алдаатай хүснэгт үзүүлж асуудлуудыг олуул.","median ба 0-ээр нөхөхөд дундаж яаж өөрчлөгдөхийг таалгуул.","Асуу: «Ижил хоёр мөр үргэлж алдаа юу?»"],
code:`import pandas as pd
import matplotlib.pyplot as plt
df = pd.DataFrame({"item": ["Талх", "Талх", "Сүү", "Ундаа"], "sold": ["10", "10", None, "7"]})
df = df.drop_duplicates()
df["sold"] = pd.to_numeric(df["sold"])
df["sold"] = df["sold"].fillna(df["sold"].median())
df.plot.bar(x="item", y="sold")
plt.show()`,
lines:["pandas.","pyplot.","Алдаатай жишээ өгөгдөл.","Бүрэн давхардсан мөрийг хасна.","Текстийг тоо болгоно.","Дутуу утгыг median-аар нөхнө.","Шууд DataFrame-ээс зурна.","Харуулна."],
errors:[["ValueError: Unable to parse","errors=\"coerce\" өгөөд NaN болсныг шалга."],["Өөрчлөлт хадгалагдахгүй","Үр дүнг буцаан оноо: df = ..."],["Бүх NaN мөрийг устгах","Хэдэн мөр алдахаа эхлээд тоол."]],
ex:[[E3,"Дутуу утгыг тоол.","a: 1","isna().sum()",d+`print(df.isna().sum())`],[E3,"Давхардлыг хас.","3 мөр","drop_duplicates",d+`print(df.drop_duplicates())`],[E3,"NaN-тай мөрийг устга.","3 мөр","dropna",d+`print(df.dropna())`],[M,"a-г дунджаар нөх.","NaN → 2.33","fillna",d+`df["a"] = df["a"].fillna(df["a"].mean())\nprint(df)`],[M,"g бүрийн нийлбэрийг зур.","x=7, y=0","groupby",d+`df.groupby("g")["a"].sum().plot.bar()`+S],[H,"[\"5\",\"алга\",\"9\"]-ийг тоо болгож дундаж ол.","7.0",'errors="coerce"',pd+`s = pd.to_numeric(pd.Series(["5","алга","9"]), errors="coerce")\nprint(s.mean())`]],
quiz:[["Дутуу утга шалгах?",["isna","isempty","null"],0,"isna"],["Давхардал хасах?",["unique_rows","drop_duplicates","remove"],1,"drop_duplicates"],["print(pd.Series([2,None,4]).mean())",["2.0","3.0","nan"],1,"NaN алгасна."],["NaN нөхөх?",["fillna","dropna","addna"],0,"fillna"],["Алдааг ол: df.dropna() дараа df өөрчлөгдөөгүй",["Буцааж оноогоогүй","import","show"],0,"df = df.dropna()"],["Гажуудалд тэсвэртэй нөхөлт?",["median","max","0"],0,"median"],["print(len(set([1,1,2])))",["3","2","1"],1,"2"],["Текстийг тоо болгох?",["to_numeric","to_text","cast_all"],0,"to_numeric"],["Эх файлыг?",["Дарж бичих","Хэвээр хадгалах","Устгах"],1,"Хадгал."],["Бүлгээр нэгтгэх?",["groupby","merge_all","stack"],0,"groupby"]],
hw:hw("Алдаатай 8 мөр өгөгдөл зохиож (жишээ) цэвэрлэ.","Өмнөх, дараах дунджийг харьцуул."),
hwKey:pd+`s = pd.Series([5, 6, None, 40, 7])\nprint(s.mean(), s.fillna(s.median()).mean())`},
{id:15,title:"Subplot: олон график нэг дор",level:"Дунд",min:90,
intro:P(["<b>Зорилго:</b> холбоотой графикуудыг зэрэгцүүлэх.","<b>Суралцах зүйл:</b> subplots, axes, sharey, suptitle.","<b>Өмнөх мэдлэг:</b> fig, ax.","<b>Чадвар:</b> жижиг dashboard зохиомжлох."]),
theory:P(["plt.subplots(мөр, багана) олон Axes үүсгэнэ.","<b>Жишээ:</b> борлуулалтын чиг хандлага ба төрлийн харьцуулалт.","Харьцуулах бол sharey=True ашигла.","<b>Хэрэглэхгүй:</b> хамааралгүй, хэт олон график нэг дор."]),
plan:plan("ax.plot, ax.set_title"),
teach:["Самбарт 2×2 тор зурж axes[мөр, багана] индексийг асуу.","sharey-тэй, -гүй хоёрыг харьцуул."],
code:`import matplotlib.pyplot as plt
fig, axes = plt.subplots(1, 2, figsize=(9, 3))
axes[0].plot([1, 2, 3], [5, 7, 6])
axes[0].set_title("Чиг хандлага")
axes[1].bar(["А", "Б"], [8, 10])
axes[1].set_title("Харьцуулалт")
fig.suptitle("Борлуулалт (жишээ өгөгдөл)")
fig.tight_layout()
plt.show()`,
lines:["pyplot.","1 мөр, 2 багана.","Зүүн талд line.","Зүүн гарчиг.","Баруун талд bar.","Баруун гарчиг.","Нийт гарчиг.","Давхцлыг арилгана.","Харуулна."],
errors:[["IndexError","1 мөртэй бол axes[0], 2×2 бол axes[0, 0]."],["'numpy.ndarray' has no attribute 'plot'","Нэг Axes-ийг сонго."],["Гарчиг давхцана","tight_layout()."]],
ex:[[E3,"1×2 үүсгэ.","2 хоосон талбай","subplots(1, 2)",`fig, ax = plt.subplots(1, 2)`+S],[E3,"2×1 шугам зур.","Дээр, доор","ax[0], ax[1]",`fig, ax = plt.subplots(2, 1)\nax[0].plot([1,2])\nax[1].plot([2,1])`+S],[E3,"Нийт гарчиг өг.","Гарчиг","suptitle",`fig, ax = plt.subplots(1, 2)\nfig.suptitle("Тайлан")`+S],[M,"2×2-ын баруун доод талд scatter.","ax[1,1]","2 индекс",`fig, ax = plt.subplots(2, 2)\nax[1,1].scatter([1,2], [3,4])`+S],[M,"2 графикийг нэг Y хуваарьтай болго.","Ижил Y","sharey",`fig, ax = plt.subplots(1, 2, sharey=True)\nax[0].bar(["a"], [3])\nax[1].bar(["b"], [9])`+S],[H,"3 аймгийн өгөгдлийг давталтаар зур (жишээ).","3 график","zip",`fig, ax = plt.subplots(1, 3, sharey=True)\nfor a, (n, v) in zip(ax, {"А":[1,2], "Б":[3,2], "В":[2,4]}.items()):\n    a.plot(v)\n    a.set_title(n)`+S]],
quiz:[["subplots(2,3) хэдэн Axes?",["5","6","3"],1,"2×3"],["Нийт гарчиг?",["suptitle","title_all","maintitle"],0,"suptitle"],["Y хуваарь хуваалцах?",["sharey","samey","y=1"],0,"sharey"],["subplots(2,2) баруун дээд?",["ax[0,1]","ax[1,0]","ax[2]"],0,"0,1"],["Алдааг ол: subplots(1,2) дараа ax[2]",["Индекс хэтэрсэн","Нэр","Хаалт"],0,"0, 1 л бий."],["Axes-ийн гарчиг?",["set_title","title=","name"],0,"set_title"],["print(2*2)",["2","4","22"],1,"4"],["Давхцал арилгах?",["tight_layout","clean","grid"],0,"tight_layout"],["sharey-ийн ашиг?",["Шударга харьцуулалт","Өнгө","Хурд"],0,"Ижил хуваарь."],["Subplot дотор зурах объект?",["Axes","DataFrame","dict"],0,"Axes"]],
hw:hw("2×2 dashboard зур: line, bar, hist, scatter.","График бүрд 1 дүгнэлт бич."),
hwKey:`fig, a = plt.subplots(2, 2)\na[0,0].plot([1,3,2]); a[0,1].bar(["x","y"], [2,5])\na[1,0].hist([1,2,2,3]); a[1,1].scatter([1,2,3], [2,3,5])\nfig.tight_layout()`+S},
{id:16,title:"Seaborn ба Heatmap",level:"Ахисан",min:90,
intro:P(["<b>Зорилго:</b> статистик график ба heatmap зурах.","<b>Суралцах зүйл:</b> barplot, heatmap, annot, cmap, corr.","<b>Өмнөх мэдлэг:</b> DataFrame, correlation.","<b>Чадвар:</b> хүснэгтэн өгөгдөл, хамаарлын матриц дүрслэх.","<code>pip install seaborn</code>"]),
theory:P(["Seaborn нь Matplotlib дээр суурилсан сан.","Heatmap утгыг өнгөөр харуулна.","<b>Жишээ:</b> гараг ба цагийн ачаалал.","barplot анхдагчаар нийлбэр биш дунджийг харуулдаг.","<b>Хэрэглэхгүй:</b> нарийн утга унших шаардлагатай атал annot-гүй heatmap."]),
plan:plan("DataFrame, correlation"),
teach:["Тоон хүснэгтээс хамгийн их утгыг хайлгаад heatmap-аар харьцуул.","Дараалсан ба төвтэй (diverging) palette-ийн ялгааг тайлбарла."],
code:`import seaborn as sns
import matplotlib.pyplot as plt
data = [[3, 8, 5], [6, 9, 4]]
sns.heatmap(data, annot=True, cmap="Blues", xticklabels=["Өглөө", "Өдөр", "Орой"], yticklabels=["Да", "Мя"])
plt.title("Үйлчлүүлэгчийн тоо (жишээ)")
plt.show()`,
lines:["seaborn-ийг sns гэж дуудна.","pyplot.","Мөр, баганатай тоо.","annot тоо бичнэ, cmap өнгөний схем, ticklabels нэрс.","Гарчиг.","Харуулна."],
errors:[["ModuleNotFoundError","pip install seaborn."],["could not convert string to float","corr(numeric_only=True)."],["Тоо харагдахгүй","annot=True."]],
ex:[[E3,"2×2 heatmap зур.","4 нүд","heatmap",sn+`sns.heatmap([[1,2],[3,4]])`+S],[E3,"Тоо харуул.","Тоотой","annot",sn+`sns.heatmap([[1,2],[3,4]], annot=True)`+S],[E3,"Seaborn barplot зур.","2 багана","x, y",sn+`sns.barplot(x=["А","Б"], y=[4,7])`+S],[M,"Correlation heatmap зур.","−1…1 матриц","corr, vmin, vmax",sn+pd+`df = pd.DataFrame({"a":[1,2,3], "b":[2,4,7], "c":[9,5,1]})\nsns.heatmap(df.corr(), annot=True, vmin=-1, vmax=1, cmap="coolwarm")`+S],[M,"boxplot-оор 2 бүлэг харьцуул.","2 хайрцаг","sns.boxplot",sn+`sns.boxplot(x=["A","A","A","B","B","B"], y=[5,6,7,3,8,9])`+S],[H,"Long хүснэгтээс pivot хийж heatmap зур.","2×2","pivot",sn+pd+`df = pd.DataFrame({"d":["Да","Да","Мя","Мя"], "h":[9,18,9,18], "n":[3,8,4,6]})\nsns.heatmap(df.pivot(index="d", columns="h", values="n"), annot=True)`+S]],
quiz:[["Heatmap утгыг юугаар харуулах вэ?",["Өнгө","Өнцөг","Урт"],0,"Өнгө."],["Тоо бичих?",["annot","label","text"],0,"annot"],["Correlation-ийн муж?",["0–100","−1…1","0…∞"],1,"−1…1"],["barplot анхдагч?",["Нийлбэр","Дундаж","Max"],1,"Дундаж."],["Өнгөний схем?",["cmap","colorset","theme_x"],0,"cmap"],["Алдааг ол: sns.heatmap гэхэд sns not defined",["import seaborn as sns","show","data"],0,"import."],["print(len([[3,8,5],[6,9,4]]))",["6","2","3"],1,"2 мөр."],["Long-ийг матриц болгох?",["pivot","head","sort"],0,"pivot"],["Эерэг ба сөрөг утгад?",["Diverging","Нэг өнгө","Санамсаргүй"],0,"Төвтэй."],["Гараг × цагийн ачаалал?",["Heatmap","Pie","Line"],0,"2 хэмжээс."]],
hw:hw("7 хоног × 3 цагийн үеийн утас хэрэглээг heatmap болго.","Хамгийн их, бага үеийг тайлбарла."),
hwKey:sn+`import numpy as np\nrng = np.random.default_rng(1)\nsns.heatmap(rng.integers(0, 60, (7, 3)), annot=True, cmap="Blues")`+S});
})();
