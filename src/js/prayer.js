/* ===== المواقع وأوقات الصلاة: مدن العالم، طريقة الحساب الرسمية لكل دولة، والتوقيت الصيفي ===== */
let LAT=21.603,LNG=39.170,TZ=3,TZN='Asia/Riyadh',CC='SA';
/* الدول: [الاسم، المنطقة الزمنية الافتراضية، طريقة الحساب] */
const CTRY={SA:['السعودية','Asia/Riyadh','uaq'],AE:['الإمارات','Asia/Dubai','uae'],KW:['الكويت','Asia/Kuwait','kwt'],QA:['قطر','Asia/Qatar','qat'],BH:['البحرين','Asia/Bahrain','qat'],OM:['عُمان','Asia/Muscat','omn'],YE:['اليمن','Asia/Aden','uaq'],
IQ:['العراق','Asia/Baghdad','mwl'],SY:['سوريا','Asia/Damascus','syr'],LB:['لبنان','Asia/Beirut','mwl'],JO:['الأردن','Asia/Amman','jor'],PS:['فلسطين','Asia/Hebron','jor'],
EG:['مصر','Africa/Cairo','egy'],SD:['السودان','Africa/Khartoum','egy'],LY:['ليبيا','Africa/Tripoli','egy'],TN:['تونس','Africa/Tunis','tun'],DZ:['الجزائر','Africa/Algiers','alg'],MA:['المغرب','Africa/Casablanca','mar'],MR:['موريتانيا','Africa/Nouakchott','mwl'],
SO:['الصومال','Africa/Mogadishu','mwl'],DJ:['جيبوتي','Africa/Djibouti','mwl'],KM:['جزر القمر','Indian/Comoro','mwl'],TR:['تركيا','Europe/Istanbul','tur'],IR:['إيران','Asia/Tehran','mwl'],
GB:['بريطانيا','Europe/London','mwl'],DE:['ألمانيا','Europe/Berlin','mwl'],FR:['فرنسا','Europe/Paris','mwl'],BE:['بلجيكا','Europe/Brussels','mwl'],NL:['هولندا','Europe/Amsterdam','mwl'],AT:['النمسا','Europe/Vienna','mwl'],SE:['السويد','Europe/Stockholm','mwl'],NO:['النرويج','Europe/Oslo','mwl'],DK:['الدنمارك','Europe/Copenhagen','mwl'],FI:['فنلندا','Europe/Helsinki','mwl'],ES:['إسبانيا','Europe/Madrid','mwl'],IT:['إيطاليا','Europe/Rome','mwl'],GR:['اليونان','Europe/Athens','mwl'],CH:['سويسرا','Europe/Zurich','mwl'],IE:['أيرلندا','Europe/Dublin','mwl'],PT:['البرتغال','Europe/Lisbon','mwl'],PL:['بولندا','Europe/Warsaw','mwl'],RU:['روسيا','Europe/Moscow','mwl'],BA:['البوسنة','Europe/Sarajevo','mwl'],CY:['قبرص','Asia/Nicosia','mwl'],HU:['المجر','Europe/Budapest','mwl'],CZ:['التشيك','Europe/Prague','mwl'],RO:['رومانيا','Europe/Bucharest','mwl'],BG:['بلغاريا','Europe/Sofia','mwl'],
US:['أمريكا','America/New_York','isna'],CA:['كندا','America/Toronto','isna'],BR:['البرازيل','America/Sao_Paulo','mwl'],MX:['المكسيك','America/Mexico_City','isna'],AR:['الأرجنتين','America/Argentina/Buenos_Aires','mwl'],
PK:['باكستان','Asia/Karachi','kar'],IN:['الهند','Asia/Kolkata','kar'],BD:['بنغلاديش','Asia/Dhaka','kar'],AF:['أفغانستان','Asia/Kabul','kar'],ID:['إندونيسيا','Asia/Jakarta','sea'],MY:['ماليزيا','Asia/Kuala_Lumpur','sea'],SG:['سنغافورة','Asia/Singapore','sea'],
UZ:['أوزبكستان','Asia/Tashkent','mwl'],AZ:['أذربيجان','Asia/Baku','tur'],KZ:['كازاخستان','Asia/Almaty','mwl'],KG:['قيرغيزستان','Asia/Bishkek','mwl'],TJ:['طاجيكستان','Asia/Dushanbe','mwl'],CN:['الصين','Asia/Shanghai','mwl'],JP:['اليابان','Asia/Tokyo','mwl'],KR:['كوريا الجنوبية','Asia/Seoul','mwl'],PH:['الفلبين','Asia/Manila','mwl'],TH:['تايلاند','Asia/Bangkok','mwl'],
NG:['نيجيريا','Africa/Lagos','mwl'],SN:['السنغال','Africa/Dakar','mwl'],KE:['كينيا','Africa/Nairobi','mwl'],ET:['إثيوبيا','Africa/Addis_Ababa','mwl'],ZA:['جنوب أفريقيا','Africa/Johannesburg','mwl'],GH:['غانا','Africa/Accra','mwl'],ML:['مالي','Africa/Bamako','mwl'],TD:['تشاد','Africa/Ndjamena','mwl'],TZ:['تنزانيا','Africa/Dar_es_Salaam','mwl'],UG:['أوغندا','Africa/Kampala','mwl'],NE:['النيجر','Africa/Niamey','mwl'],ER:['إريتريا','Africa/Asmara','mwl'],
AU:['أستراليا','Australia/Sydney','mwl'],NZ:['نيوزيلندا','Pacific/Auckland','mwl']};
/* طرق الحساب: f زاوية الفجر، i زاوية العشاء، im دقائق العشاء بعد المغرب */
const METHODS={uaq:{n:'أم القرى (مكة المكرمة)',f:18.5,im:90,ram:120},egy:{n:'الهيئة المصرية العامة للمساحة',f:19.5,i:17.5},mwl:{n:'رابطة العالم الإسلامي',f:18,i:17},
  syr:{n:'وزارة الأوقاف السورية',f:18,i:17},jor:{n:'وزارة الأوقاف الأردنية',f:18,i:18},uae:{n:'الهيئة العامة للشؤون الإسلامية (الإمارات)',f:18.2,i:18.2},kwt:{n:'وزارة الأوقاف الكويتية',f:18,i:17.5},
  qat:{n:'وزارة الأوقاف القطرية',f:18,im:90},omn:{n:'وزارة الأوقاف العُمانية',f:18,i:18},mar:{n:'وزارة الأوقاف المغربية',f:19,i:17},tun:{n:'وزارة الشؤون الدينية التونسية',f:18,i:18},
  alg:{n:'وزارة الشؤون الدينية الجزائرية',f:18,i:17},tur:{n:'رئاسة الشؤون الدينية التركية',f:18,i:17},isna:{n:'الجمعية الإسلامية لأمريكا الشمالية (ISNA)',f:15,i:15},
  kar:{n:'جامعة العلوم الإسلامية بكراتشي',f:18,i:18},sea:{n:'إندونيسيا وماليزيا وسنغافورة',f:20,i:18}};
/* المدن: مفتاح|الاسم|English|عرض|طول|الدولة|منطقة زمنية خاصة (اختياري) */
const CITY_SRC=`jed|جدة|Jeddah|21.603|39.170|SA
mak|مكة المكرمة|Makkah|21.4225|39.8262|SA
med|المدينة المنورة|Madinah|24.4672|39.6111|SA
ruh|الرياض|Riyadh|24.7136|46.6753|SA
dmm|الدمام|Dammam|26.4207|50.0888|SA
khb|الخبر|Khobar|26.2172|50.1971|SA
hasa|الأحساء|Al Ahsa|25.383|49.586|SA
taif|الطائف|Taif|21.2703|40.4158|SA
abha|أبها|Abha|18.2164|42.5053|SA
khm|خميس مشيط|Khamis Mushait|18.3|42.73|SA
tbk|تبوك|Tabuk|28.3835|36.5662|SA
bur|بريدة|Buraidah|26.326|43.975|SA
unz|عنيزة|Unaizah|26.084|43.994|SA
hail|حائل|Hail|27.5114|41.7208|SA
jaz|جازان|Jazan|16.8892|42.5511|SA
naj|نجران|Najran|17.5656|44.2289|SA
yan|ينبع|Yanbu|24.0895|38.0618|SA
jub|الجبيل|Jubail|27.0|49.66|SA
khj|الخرج|Al Kharj|24.155|47.312|SA
hfb|حفر الباطن|Hafar Al-Batin|28.433|45.97|SA
arar|عرعر|Arar|30.975|41.038|SA
skk|سكاكا|Sakaka|29.97|40.2|SA
bah2|الباحة|Al Baha|20.012|41.467|SA
qtf|القطيف|Qatif|26.565|50.012|SA
dxb|دبي|Dubai|25.2048|55.2708|AE
auh|أبوظبي|Abu Dhabi|24.4539|54.3773|AE
shj|الشارقة|Sharjah|25.3463|55.4209|AE
ain|العين|Al Ain|24.2075|55.7447|AE
ajm|عجمان|Ajman|25.4052|55.5136|AE
rak|رأس الخيمة|Ras Al Khaimah|25.8007|55.9762|AE
fuj|الفجيرة|Fujairah|25.1288|56.3265|AE
kwi|الكويت|Kuwait City|29.3759|47.9774|KW
jhr|الجهراء|Jahra|29.337|47.658|KW
doh|الدوحة|Doha|25.2854|51.531|QA
bah|المنامة|Manama|26.2285|50.586|BH
mct|مسقط|Muscat|23.588|58.3829|OM
sll|صلالة|Salalah|17.0151|54.0924|OM
soh|صحار|Sohar|24.347|56.709|OM
nzw|نزوى|Nizwa|22.933|57.53|OM
san|صنعاء|Sanaa|15.3694|44.191|YE
adn|عدن|Aden|12.7855|45.0187|YE
taz|تعز|Taiz|13.579|44.021|YE
hod|الحديدة|Hodeidah|14.798|42.954|YE
mkl|المكلا|Mukalla|14.542|49.124|YE
bgd|بغداد|Baghdad|33.3152|44.3661|IQ
bsr|البصرة|Basra|30.5085|47.7804|IQ
mos|الموصل|Mosul|36.34|43.13|IQ
ebl|أربيل|Erbil|36.191|44.009|IQ
njf|النجف|Najaf|32.0|44.335|IQ
krb|كربلاء|Karbala|32.616|44.024|IQ
kirk|كركوك|Kirkuk|35.468|44.392|IQ
sul|السليمانية|Sulaymaniyah|35.557|45.435|IQ
ram|الرمادي|Ramadi|33.42|43.3|IQ
dam|دمشق|Damascus|33.5138|36.2765|SY
alp|حلب|Aleppo|36.2021|37.1343|SY
homs|حمص|Homs|34.7324|36.7137|SY
hama|حماة|Hama|35.1318|36.7578|SY
lat|اللاذقية|Latakia|35.5317|35.7901|SY
trt|طرطوس|Tartus|34.889|35.8866|SY
idl|إدلب|Idlib|35.9306|36.6339|SY
dez|دير الزور|Deir ez-Zor|35.336|40.14|SY
raq|الرقة|Raqqa|35.95|39.01|SY
hsk|الحسكة|Hasakah|36.5|40.75|SY
qam|القامشلي|Qamishli|37.05|41.22|SY
dar|درعا|Daraa|32.625|36.106|SY
suw|السويداء|Suwayda|32.708|36.566|SY
qun|القنيطرة|Quneitra|33.126|35.824|SY
jbl|جبلة|Jableh|35.361|35.925|SY
bny|بانياس|Baniyas|35.182|35.949|SY
saf|صافيتا|Safita|34.82|36.117|SY
slm|السلمية|Salamiyah|35.011|37.053|SY
mrt|معرة النعمان|Maarat al-Numan|35.648|36.672|SY
srq|سراقب|Saraqib|35.864|36.8|SY
jsr|جسر الشغور|Jisr al-Shughur|35.81|36.318|SY
bab|الباب|Al-Bab|36.371|37.517|SY
aza|أعزاز|Azaz|36.586|37.046|SY
afr|عفرين|Afrin|36.512|36.869|SY
mnb|منبج|Manbij|36.528|37.955|SY
jrb|جرابلس|Jarabulus|36.817|38.011|SY
tad|تدمر|Palmyra|34.56|38.267|SY
mya|الميادين|Al Mayadin|35.02|40.452|SY
bkm|البوكمال|Abu Kamal|34.452|40.918|SY
dum|دوما|Douma|33.572|36.402|SY
jrm|جرمانا|Jaramana|33.486|36.346|SY
zbd|الزبداني|Zabadani|33.725|36.1|SY
nbk|النبك|An-Nabk|34.024|36.728|SY
qsy|القصير|Al-Qusayr|34.509|36.58|SY
tlk|تلكلخ|Tell Kalakh|34.668|36.26|SY
tab|تل أبيض|Tell Abyad|36.697|38.954|SY
bey|بيروت|Beirut|33.8938|35.5018|LB
trp|طرابلس (لبنان)|Tripoli LB|34.4367|35.8497|LB
sid|صيدا|Sidon|33.5571|35.3729|LB
tyr|صور|Tyre|33.273|35.194|LB
zah|زحلة|Zahle|33.85|35.902|LB
bal|بعلبك|Baalbek|34.006|36.204|LB
amm|عمّان|Amman|31.9454|35.9284|JO
zrq|الزرقاء|Zarqa|32.0728|36.088|JO
irb|إربد|Irbid|32.5556|35.85|JO
aqb|العقبة|Aqaba|29.532|35.0063|JO
mfq|المفرق|Mafraq|32.343|36.208|JO
krk|الكرك|Karak|31.185|35.705|JO
slt|السلط|Salt|32.039|35.727|JO
mdb|مادبا|Madaba|31.716|35.794|JO
man|معان|Maan|30.196|35.734|JO
jrs|جرش|Jerash|32.28|35.899|JO
rmt|الرمثا|Ramtha|32.559|36.007|JO
qds|القدس|Jerusalem|31.7683|35.2137|PS
gza|غزة|Gaza|31.5017|34.4668|PS|Asia/Gaza
khy|خان يونس|Khan Yunis|31.346|34.306|PS|Asia/Gaza
rfh|رفح|Rafah|31.287|34.252|PS|Asia/Gaza
rml|رام الله|Ramallah|31.9038|35.2034|PS
nbl|نابلس|Nablus|32.2211|35.2544|PS
khl|الخليل|Hebron|31.5326|35.0998|PS
jen|جنين|Jenin|32.461|35.3|PS
bth|بيت لحم|Bethlehem|31.705|35.2|PS
tlk2|طولكرم|Tulkarm|32.31|35.028|PS
hfa|حيفا|Haifa|32.794|34.9896|PS|Asia/Jerusalem
nsr|الناصرة|Nazareth|32.699|35.303|PS|Asia/Jerusalem
akk|عكا|Akka|32.927|35.083|PS|Asia/Jerusalem
yaf|يافا|Jaffa|32.05|34.756|PS|Asia/Jerusalem
cai|القاهرة|Cairo|30.0444|31.2357|EG
giz|الجيزة|Giza|30.0131|31.2089|EG
alx|الإسكندرية|Alexandria|31.2001|29.9187|EG
pts|بورسعيد|Port Said|31.2653|32.3019|EG
suz|السويس|Suez|29.9668|32.5498|EG
ism|الإسماعيلية|Ismailia|30.5965|32.2715|EG
mns|المنصورة|Mansoura|31.0409|31.3785|EG
tnt|طنطا|Tanta|30.7865|31.0004|EG
zag|الزقازيق|Zagazig|30.5877|31.502|EG
mhl|المحلة الكبرى|El Mahalla|30.97|31.167|EG
dmh|دمنهور|Damanhur|31.034|30.468|EG
dmt|دمياط|Damietta|31.417|31.814|EG
kfs|كفر الشيخ|Kafr El Sheikh|31.111|30.94|EG
shb|شبين الكوم|Shibin El Kom|30.552|31.009|EG
bnh|بنها|Banha|30.466|31.185|EG
fym|الفيوم|Faiyum|29.309|30.842|EG
bns|بني سويف|Beni Suef|29.074|31.097|EG
mny|المنيا|Minya|28.1099|30.7503|EG
ast|أسيوط|Asyut|27.1809|31.1837|EG
shg|سوهاج|Sohag|26.5591|31.6957|EG
qna|قنا|Qena|26.164|32.727|EG
lxr|الأقصر|Luxor|25.6872|32.6396|EG
asw|أسوان|Aswan|24.0889|32.8998|EG
hrg|الغردقة|Hurghada|27.2579|33.8116|EG
ssh|شرم الشيخ|Sharm El Sheikh|27.9158|34.33|EG
mtr|مرسى مطروح|Marsa Matruh|31.354|27.237|EG
ars|العريش|Arish|31.131|33.8|EG
oct|السادس من أكتوبر|6th of October|29.938|30.913|EG
trm|العاشر من رمضان|10th of Ramadan|30.297|31.743|EG
krt|الخرطوم|Khartoum|15.5007|32.5599|SD
omd|أم درمان|Omdurman|15.644|32.478|SD
pts2|بورتسودان|Port Sudan|19.6158|37.2164|SD
kas|كسلا|Kassala|15.451|36.4|SD
wmd|ود مدني|Wad Madani|14.4|33.519|SD
obd|الأبيض|El Obeid|13.184|30.217|SD
nya|نيالا|Nyala|12.05|24.88|SD
tip|طرابلس (ليبيا)|Tripoli LY|32.8872|13.1913|LY
bng|بنغازي|Benghazi|32.1167|20.0667|LY
msr|مصراتة|Misrata|32.3754|15.0925|LY
sbh|سبها|Sabha|27.038|14.426|LY
tun|تونس|Tunis|36.8065|10.1815|TN
sfx|صفاقس|Sfax|34.74|10.76|TN
sus|سوسة|Sousse|35.8256|10.6084|TN
kai|القيروان|Kairouan|35.678|10.096|TN
alg|الجزائر|Algiers|36.7538|3.0588|DZ
orn|وهران|Oran|35.6971|-0.6308|DZ
cst|قسنطينة|Constantine|36.365|6.6147|DZ
anb|عنابة|Annaba|36.9|7.766|DZ
bld|البليدة|Blida|36.47|2.828|DZ
stf|سطيف|Setif|36.19|5.414|DZ
tlm|تلمسان|Tlemcen|34.878|-1.315|DZ
rba|الرباط|Rabat|34.0209|-6.8416|MA
cas|الدار البيضاء|Casablanca|33.5731|-7.5898|MA
mrk|مراكش|Marrakesh|31.6295|-7.9811|MA
fes|فاس|Fes|34.0181|-5.0078|MA
tng|طنجة|Tangier|35.7595|-5.834|MA
agd|أغادير|Agadir|30.4278|-9.5981|MA
mkn|مكناس|Meknes|33.8935|-5.5473|MA
ouj|وجدة|Oujda|34.681|-1.908|MA
ttn|تطوان|Tetouan|35.573|-5.368|MA
lay|العيون|Laayoune|27.153|-13.203|MA
nkc|نواكشوط|Nouakchott|18.0735|-15.9582|MR
mgq|مقديشو|Mogadishu|2.0469|45.3182|SO
jib|جيبوتي|Djibouti|11.588|43.145|DJ
mrn|موروني|Moroni|-11.702|43.256|KM
ist|إسطنبول|Istanbul|41.0082|28.9784|TR
ank|أنقرة|Ankara|39.9334|32.8597|TR
izm|إزمير|Izmir|38.4237|27.1428|TR
brs|بورصة|Bursa|40.1885|29.061|TR
ant|أنطاليا|Antalya|36.8969|30.7133|TR
ada|أضنة|Adana|37.0|35.3213|TR
gaz|غازي عنتاب|Gaziantep|37.0662|37.3833|TR
kny|قونية|Konya|37.8746|32.4932|TR
urf|أورفا|Sanliurfa|37.1591|38.7969|TR
mer|مرسين|Mersin|36.8|34.633|TR
kys|قيصري|Kayseri|38.72|35.487|TR
hty|أنطاكيا|Antakya|36.202|36.16|TR
kls|كلس|Kilis|36.718|37.121|TR
mrs|كهرمان مرعش|Kahramanmaras|37.585|36.937|TR
dyb|ديار بكر|Diyarbakir|37.914|40.23|TR
mrd|ماردين|Mardin|37.313|40.735|TR
mlt|ملاطية|Malatya|38.355|38.309|TR
skr|سكاريا|Sakarya|40.78|30.403|TR
koc|كوجالي|Kocaeli|40.765|29.94|TR
esk|إسكي شهر|Eskisehir|39.776|30.52|TR
sms|سامسون|Samsun|41.286|36.33|TR
trb|طرابزون|Trabzon|41.0|39.717|TR
thr|طهران|Tehran|35.6892|51.389|IR
lon|لندن|London|51.5074|-0.1278|GB
mch|مانشستر|Manchester|53.48|-2.242|GB
bhm|برمنغهام|Birmingham|52.486|-1.89|GB
gls|غلاسكو|Glasgow|55.864|-4.252|GB
ber|برلين|Berlin|52.52|13.405|DE
ham|هامبورغ|Hamburg|53.5511|9.9937|DE
muc|ميونخ|Munich|48.1351|11.582|DE
fra|فرانكفورت|Frankfurt|50.11|8.682|DE
cgn|كولونيا|Cologne|50.938|6.96|DE
str|شتوتغارت|Stuttgart|48.776|9.183|DE
dus|دوسلدورف|Dusseldorf|51.227|6.774|DE
ess|إيسن|Essen|51.456|7.012|DE
dtm|دورتموند|Dortmund|51.514|7.468|DE
bre|بريمن|Bremen|53.079|8.802|DE
han|هانوفر|Hannover|52.375|9.732|DE
lej|لايبزيغ|Leipzig|51.34|12.375|DE
drs|دريسدن|Dresden|51.05|13.738|DE
nue|نورنبرغ|Nuremberg|49.452|11.077|DE
par|باريس|Paris|48.8566|2.3522|FR
mrs2|مرسيليا|Marseille|43.2965|5.3698|FR
lyo|ليون|Lyon|45.764|4.836|FR
bru|بروكسل|Brussels|50.8503|4.3517|BE
ams|أمستردام|Amsterdam|52.3676|4.9041|NL
rtm|روتردام|Rotterdam|51.924|4.478|NL
vie|فيينا|Vienna|48.2082|16.3738|AT
sto|ستوكهولم|Stockholm|59.3293|18.0686|SE
got|غوتنبرغ|Gothenburg|57.709|11.975|SE
mal|مالمو|Malmo|55.605|13.004|SE
osl|أوسلو|Oslo|59.9139|10.7522|NO
cph|كوبنهاغن|Copenhagen|55.6761|12.5683|DK
hel|هلسنكي|Helsinki|60.17|24.938|FI
mad|مدريد|Madrid|40.4168|-3.7038|ES
bcn|برشلونة|Barcelona|41.3874|2.1686|ES
rom|روما|Rome|41.9028|12.4964|IT
mil|ميلانو|Milan|45.464|9.19|IT
ath|أثينا|Athens|37.984|23.728|GR
zrh|زيورخ|Zurich|47.377|8.541|CH
gva|جنيف|Geneva|46.204|6.143|CH
dub|دبلن|Dublin|53.35|-6.26|IE
lis|لشبونة|Lisbon|38.722|-9.139|PT
waw|وارسو|Warsaw|52.23|21.012|PL
mow|موسكو|Moscow|55.7558|37.6173|RU
kzn|قازان|Kazan|55.796|49.106|RU
sjj|سراييفو|Sarajevo|43.856|18.413|BA
nic|نيقوسيا|Nicosia|35.185|33.382|CY
bud|بودابست|Budapest|47.498|19.04|HU
prg|براغ|Prague|50.075|14.437|CZ
buh|بوخارست|Bucharest|44.426|26.102|RO
sof|صوفيا|Sofia|42.698|23.322|BG
nyc|نيويورك|New York|40.7128|-74.006|US|America/New_York
was|واشنطن|Washington|38.9072|-77.0369|US|America/New_York
dtw|ديربورن|Dearborn|42.322|-83.176|US|America/Detroit
chi|شيكاغو|Chicago|41.8781|-87.6298|US|America/Chicago
hou|هيوستن|Houston|29.7604|-95.3698|US|America/Chicago
dal|دالاس|Dallas|32.777|-96.797|US|America/Chicago
lax|لوس أنجلوس|Los Angeles|34.0522|-118.2437|US|America/Los_Angeles
sfo|سان فرانسيسكو|San Francisco|37.775|-122.419|US|America/Los_Angeles
phx|فينيكس|Phoenix|33.448|-112.074|US|America/Phoenix
yyz|تورنتو|Toronto|43.6532|-79.3832|CA|America/Toronto
mss|ميسيساغا|Mississauga|43.589|-79.644|CA|America/Toronto
ott|أوتاوا|Ottawa|45.421|-75.697|CA|America/Toronto
yul|مونتريال|Montreal|45.5017|-73.5673|CA|America/Toronto
yyc|كالغاري|Calgary|51.045|-114.072|CA|America/Edmonton
yeg|إدمونتون|Edmonton|53.546|-113.494|CA|America/Edmonton
yvr|فانكوفر|Vancouver|49.283|-123.121|CA|America/Vancouver
sao|ساو باولو|Sao Paulo|-23.55|-46.633|BR
mex|مكسيكو سيتي|Mexico City|19.433|-99.133|MX
bue|بوينس آيرس|Buenos Aires|-34.604|-58.382|AR
khi|كراتشي|Karachi|24.8607|67.0011|PK
lhe|لاهور|Lahore|31.5204|74.3587|PK
isb|إسلام آباد|Islamabad|33.6844|73.0479|PK
del|دلهي|Delhi|28.6139|77.209|IN
bom|مومباي|Mumbai|19.076|72.8777|IN
hyd|حيدر آباد|Hyderabad|17.385|78.4867|IN
dac|دكا|Dhaka|23.8103|90.4125|BD
kbl|كابل|Kabul|34.5553|69.2075|AF
jkt|جاكرتا|Jakarta|-6.2088|106.8456|ID
kul|كوالالمبور|Kuala Lumpur|3.139|101.6869|MY
sin|سنغافورة|Singapore|1.3521|103.8198|SG
tas|طشقند|Tashkent|41.2995|69.2401|UZ
bak|باكو|Baku|40.4093|49.8671|AZ
ala|ألماتي|Almaty|43.238|76.889|KZ
frn|بيشكيك|Bishkek|42.875|74.59|KG
dyu|دوشنبه|Dushanbe|38.56|68.787|TJ
pek|بكين|Beijing|39.904|116.407|CN
tyo|طوكيو|Tokyo|35.68|139.69|JP
sel|سيول|Seoul|37.566|126.978|KR
mnl|مانيلا|Manila|14.6|120.984|PH
bkk|بانكوك|Bangkok|13.756|100.502|TH
los|لاغوس|Lagos|6.5244|3.3792|NG
kan|كانو|Kano|12.0|8.517|NG
abv|أبوجا|Abuja|9.058|7.489|NG
dkr|دكار|Dakar|14.7167|-17.4677|SN
nbo|نيروبي|Nairobi|-1.2921|36.8219|KE
add|أديس أبابا|Addis Ababa|9.03|38.74|ET
jnb|جوهانسبرغ|Johannesburg|-26.2041|28.0473|ZA
cpt|كيب تاون|Cape Town|-33.925|18.424|ZA
acc|أكرا|Accra|5.603|-0.187|GH
bko|باماكو|Bamako|12.639|-8.003|ML
ndj|انجامينا|NDjamena|12.134|15.056|TD
dar2|دار السلام|Dar es Salaam|-6.792|39.208|TZ
kla|كمبالا|Kampala|0.347|32.582|UG
nim|نيامي|Niamey|13.512|2.112|NE
asm|أسمرة|Asmara|15.322|38.925|ER
syd|سيدني|Sydney|-33.8688|151.2093|AU|Australia/Sydney
mel|ملبورن|Melbourne|-37.8136|144.9631|AU|Australia/Melbourne
per|بيرث|Perth|-31.953|115.857|AU|Australia/Perth
akl|أوكلاند|Auckland|-36.848|174.763|NZ`;
const CITIES={};CITY_SRC.split('\n').forEach(l=>{const[k,ar,en,la,ln,cc,tz]=l.split('|');CITIES[k]=[ar,+la,+ln,tz||(CTRY[cc]||[])[1]||'UTC',cc,en]});

/* فرق التوقيت عن UTC بالساعات لمنطقة زمنية في تاريخ معيّن (يراعي التوقيت الصيفي) */
const _tzc={};
function tzOff(tz,d){d=d||new Date();const k=tz+'|'+d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate();if(_tzc[k]!=null)return _tzc[k];let o;
  try{const p={};new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'}).formatToParts(new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate(),12))).forEach(x=>p[x.type]=+x.value);
    o=(Date.UTC(p.year,p.month-1,p.day,p.hour%24,p.minute)-Date.UTC(d.getFullYear(),d.getMonth(),d.getDate(),12))/36e5}catch(e){o=-new Date(d).getTimezoneOffset()/60}
  return _tzc[k]=o}
const devTZ=()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){return''}};
function setCity(k){const c=CITIES[k]||CITIES[guessCity()];LAT=c[1];LNG=c[2];TZN=c[3];CC=c[4];TZ=tzOff(TZN)}
function setLoc(l){LAT=+l.lat;LNG=+l.lng;
  /* المنطقة الزمنية: المحفوظة، أو منطقة الجهاز إذا كانت تطابق الفرق القديم، وإلا أقرب مدينة */
  const n=nearCity(LAT,LNG),dz=devTZ();
  TZN=l.tzn||(dz&&Math.abs(tzOff(dz)-(+l.tz))<.01?dz:(n.km<400?CITIES[n.k][3]:''));CC=l.cc||(n.km<400?CITIES[n.k][4]:'');
  TZ=TZN?tzOff(TZN):+l.tz||0}
const TZC={};for(const k in CITIES){const z=CITIES[k][3];if(!TZC[z])TZC[z]=k}
Object.assign(TZC,{'Asia/Riyadh':'ruh','Asia/Damascus':'dam','Asia/Amman':'amm','Africa/Cairo':'cai','Asia/Hebron':'qds','Europe/Istanbul':'ist','Asia/Baghdad':'bgd','Europe/Berlin':'ber','Asia/Dubai':'dxb'});
function guessCity(){const z=devTZ();if(TZC[z])return TZC[z];const off=-new Date().getTimezoneOffset()/60;return off===4?'dxb':off===2?'cai':'mak'}
const kmBetween=(a,b,c,d)=>{const R=6371,x=rad(c-a),y=rad(d-b),h=Math.sin(x/2)**2+Math.cos(rad(a))*Math.cos(rad(c))*Math.sin(y/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
function nearCity(lat,lng){let b=null,bd=1e9;for(const k in CITIES){const c=CITIES[k],d=kmBetween(lat,lng,c[1],c[2]);if(d<bd){bd=d;b=k}}return{k:b,km:bd,far:bd>35}}
/* اسم الموقع: المدينة، أو «قرب المدينة»، أو الدولة فقط إذا كانت أقرب مدينة بعيدة */
function placeName(lat,lng){const n=nearCity(lat,lng),c=CITIES[n.k];if(n.km<=35)return c[0];if(n.km<=120)return'قرب '+c[0];if(n.km<=450)return(CTRY[c[4]]||[''])[0]||'موقعك';return'موقعك الحالي'}
function method(){const m=(typeof G!=='undefined'&&G.method)||((CTRY[CC]||[])[2])||'mwl';return METHODS[m]?m:'mwl'}
const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI,fix=(a,b)=>{a=a-b*Math.floor(a/b);return a<0?a+b:a};
function jul(y,m,d){if(m<=2){y--;m+=12}const A=Math.floor(y/100),B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5}
function sun(jd){const D=jd-2451545,g=fix(357.529+.98560028*D,360),q=fix(280.459+.98564736*D,360),L=fix(q+1.915*Math.sin(rad(g))+.02*Math.sin(rad(2*g)),360),e=23.439-.00000036*D,RA=fix(deg(Math.atan2(Math.cos(rad(e))*Math.sin(rad(L)),Math.cos(rad(L))))/15,24);return{dec:deg(Math.asin(Math.sin(rad(e))*Math.sin(rad(L)))),eqt:fix(q/15-RA+12,24)-12}}
function hMonth(d){try{return +new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric'}).formatToParts(d).find(p=>p.type==='month').value}catch(e){return 0}}
function prayers(d){
  const M=METHODS[method()],hanafi=typeof G!=='undefined'&&G.asr===2;
  const jd=jul(d.getFullYear(),d.getMonth()+1,d.getDate())-LNG/(15*24);
  const mid=t=>fix(12-sun(jd+t/24).eqt,24);
  const ang=(a,t,ccw)=>{const s=sun(jd+t/24),x=(-Math.sin(rad(a))-Math.sin(rad(s.dec))*Math.sin(rad(LAT)))/(Math.cos(rad(s.dec))*Math.cos(rad(LAT)));if(x<-1||x>1)return NaN;const T=deg(Math.acos(x))/15;return mid(t)+(ccw?-T:T)};
  const asr=t=>{const dc=sun(jd+t/24).dec;return ang(-deg(Math.atan(1/((hanafi?2:1)+Math.tan(rad(Math.abs(LAT-dc)))))),t)};
  let t={f:5,r:6,z:12,a:13,m:18,i:19.5};
  for(let i=0;i<3;i++)t={f:ang(M.f,t.f||5,1),r:ang(.833,t.r||6,1),z:mid(t.z),a:asr(t.a||13),m:ang(.833,t.m||18),i:M.i?ang(M.i,t.i||19.5):NaN};
  /* خطوط العرض العالية: إن لم تصل الشمس للزاوية نأخذ نسبة من الليل */
  const night=24-(t.m-t.r);
  if(isNaN(t.f)||(t.r-t.f)>night*M.f/60)t.f=t.r-night*M.f/60;
  if(M.i&&(isNaN(t.i)||(t.i-t.m)>night*M.i/60))t.i=t.m+night*M.i/60;
  const off=TZN?tzOff(TZN,d):TZ,c=h=>Math.round((h+off-LNG/15)*60);
  const o={fajr:c(t.f),sunrise:c(t.r),dhuhr:c(t.z),asr:c(t.a),maghrib:c(t.m)};
  o.ram=hMonth(d)===9;o.isha=M.im?o.maghrib+(o.ram&&M.ram?M.ram:M.im):c(t.i);return o}
/* تحديث فرق التوقيت مرة كل ساعة (لتغيّر التوقيت الصيفي) */
setInterval(()=>{if(TZN)TZ=tzOff(TZN)},36e5);
