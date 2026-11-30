/* ===== قاعدة التمارين: أكثر من 200 تمرين (عربي + English) =====
   النوع: bw وزن الجسم، cardio كارديو، db دمبل، bb بار، kb كيتل بيل، band مطاط، gym أجهزة وكيبل، st إطالة
   العضلة: chest صدر، back ظهر، shoulders أكتاف، arms ذراعان، legs أرجل، glutes أرداف، core بطن، full كامل الجسم، cardio قلب، mob مرونة */
const EXCAT={bw:'وزن الجسم',cardio:'كارديو',db:'دمبل',bb:'بار',kb:'كيتل بيل',band:'مطاط',gym:'جيم وأجهزة',st:'إطالة'};
const EXMUS={chest:'صدر',back:'ظهر',shoulders:'أكتاف',arms:'ذراعان',legs:'أرجل',glutes:'أرداف',core:'بطن',full:'كامل الجسم',cardio:'قلب وتحمّل',mob:'مرونة'};
const EXDB_SRC=`pu|ضغط أرضي|Push-up|bw|chest
puw|ضغط واسع|Wide Push-up|bw|chest
pud|ضغط ماسي|Diamond Push-up|bw|arms
pui|ضغط مائل باليدين على مرتفع|Incline Push-up|bw|chest
pudc|ضغط مائل بالرجلين على مرتفع|Decline Push-up|bw|chest
puk|ضغط على الركبتين|Knee Push-up|bw|chest
pup|ضغط بايك|Pike Push-up|bw|shoulders
pua|ضغط الرامي|Archer Push-up|bw|chest
pux|ضغط انفجاري|Plyometric Push-up|bw|chest
chd|غطس على الكرسي|Chair Dips|bw|arms
pl|عقلة|Pull-up|bw|back
cu|عقلة بقبضة معكوسة|Chin-up|bw|back
ir|تجديف مقلوب تحت الطاولة|Inverted Row|bw|back
sm|سوبرمان|Superman|bw|back
bsq|سكوات بوزن الجسم|Bodyweight Squat|bw|legs
jsq|سكوات بالقفز|Jump Squat|bw|legs
ssq|سكوات سومو|Sumo Squat|bw|legs
spsq|سكوات منقسم|Split Squat|bw|legs
bbss|سكوات بلغاري بوزن الجسم|Bodyweight Bulgarian Split Squat|bw|legs
fl|طعنة أمامية|Forward Lunge|bw|legs
rl|طعنة خلفية|Reverse Lunge|bw|legs
wl|طعنة المشي|Walking Lunge|bw|legs
ll|طعنة جانبية|Lateral Lunge|bw|legs
stu|صعود على كرسي|Step-up|bw|legs
ws|الجلوس على الحائط|Wall Sit|bw|legs
gb|جسر الأرداف|Glute Bridge|bw|glutes
sgb|جسر الأرداف برجل واحدة|Single-Leg Glute Bridge|bw|glutes
cr|رفع السمانة|Calf Raise|bw|legs
scr|رفع السمانة برجل واحدة|Single-Leg Calf Raise|bw|legs
pis|سكوات المسدس بمساعدة|Assisted Pistol Squat|bw|legs
nc|نوردك للخلفية|Nordic Hamstring Curl|bw|legs
dk|ركلة الحمار|Donkey Kick|bw|glutes
fh|فتح الورك (حنفية النار)|Fire Hydrant|bw|glutes
pk|بلانك|Plank|bw|core
spk|بلانك جانبي|Side Plank|bw|core
cn|كرنش|Crunch|bw|core
bcn|كرنش الدراجة|Bicycle Crunch|bw|core
lr|رفع الرجلين|Lying Leg Raise|bw|core
fk|رفرفة الرجلين|Flutter Kicks|bw|core
db0|الحشرة الميتة|Dead Bug|bw|core
bd|الطائر والكلب|Bird Dog|bw|core
hh|ثبات التجويف|Hollow Hold|bw|core
rt|اللف الروسي|Russian Twist|bw|core
vu|في أب|V-up|bw|core
rcn|كرنش عكسي|Reverse Crunch|bw|core
hkr|رفع الركبتين معلّقاً|Hanging Knee Raise|bw|core
mc|متسلق الجبل|Mountain Climber|cardio|cardio
jj|قفز النجمة|Jumping Jacks|cardio|cardio
hk|ركبتين عاليتين|High Knees|cardio|cardio
bk|ركل المؤخرة|Butt Kicks|cardio|cardio
bp|بيربي|Burpee|cardio|full
skj|قفز المتزلج|Skater Jumps|cardio|cardio
jr|نط الحبل|Jump Rope|cardio|cardio
sbx|ملاكمة الظل|Shadow Boxing|cardio|cardio
rip|جري في المكان|Running in Place|cardio|cardio
bw2|مشي سريع|Brisk Walk|cardio|cardio
run|جري|Running|cardio|cardio
cyc|ركوب الدراجة|Cycling|cardio|cardio
sbk|دراجة ثابتة|Stationary Bike|cardio|cardio
tiw|مشي مائل على السير|Incline Treadmill Walk|cardio|cardio
row|جهاز التجديف|Rowing Machine|cardio|full
ell|جهاز الإليبتيكال|Elliptical|cardio|cardio
stc|صعود الدرج|Stair Climber|cardio|cardio
swm|سباحة|Swimming|cardio|full
tj|قفز بضم الركبتين|Tuck Jump|cardio|legs
bcr|زحف الدب|Bear Crawl|cardio|full
spr|عدو متقطع|Sprint Intervals|cardio|cardio
dbp|ضغط الصدر بالدمبل|Dumbbell Bench Press|db|chest
dfp|ضغط الصدر على الأرض بالدمبل|Dumbbell Floor Press|db|chest
idp|ضغط الصدر المائل بالدمبل|Incline Dumbbell Press|db|chest
dfl|تفتيح بالدمبل|Dumbbell Fly|db|chest
dpo|بول أوفر بالدمبل|Dumbbell Pullover|db|chest
dor|تجديف بالدمبل بيد واحدة|One-Arm Dumbbell Row|db|back
dbr|تجديف بالدمبل بانحناء|Dumbbell Bent-Over Row|db|back
drf|تفتيح خلفي بالدمبل|Dumbbell Reverse Fly|db|shoulders
dsp|ضغط الكتف بالدمبل|Dumbbell Shoulder Press|db|shoulders
arp|ضغط أرنولد|Arnold Press|db|shoulders
lat|رفرفة جانبية|Lateral Raise|db|shoulders
frr|رفرفة أمامية|Front Raise|db|shoulders
dur|سحب عمودي بالدمبل|Dumbbell Upright Row|db|shoulders
dsh|رفع الكتفين بالدمبل|Dumbbell Shrug|db|back
dcu|بايسبس بالدمبل|Dumbbell Curl|db|arms
hmc|بايسبس هامر|Hammer Curl|db|arms
ccu|بايسبس تركيز|Concentration Curl|db|arms
icu|بايسبس على بنش مائل|Incline Dumbbell Curl|db|arms
zcu|بايسبس زوتمان|Zottman Curl|db|arms
dote|ترايسبس خلف الرأس بالدمبل|Overhead Dumbbell Triceps Extension|db|arms
dsk|سكل كراشر بالدمبل|Dumbbell Skull Crusher|db|arms
dkb|ترايسبس كيك باك|Dumbbell Kickback|db|arms
gsq|سكوات بالدمبل أمام الصدر|Goblet Squat|db|legs
dfs|سكوات أمامي بالدمبل|Dumbbell Front Squat|db|legs
drdl|ديدلفت روماني بالدمبل|Dumbbell Romanian Deadlift|db|legs
ddl|ديدلفت بالدمبل|Dumbbell Deadlift|db|legs
dsdl|ديدلفت سومو بالدمبل|Dumbbell Sumo Deadlift|db|legs
dlu|طعنات بالدمبل|Dumbbell Lunge|db|legs
dwl|طعنة المشي بالدمبل|Dumbbell Walking Lunge|db|legs
dsu|صعود بالدمبل|Dumbbell Step-up|db|legs
dbss|سكوات بلغاري بالدمبل|Dumbbell Bulgarian Split Squat|db|legs
dht|رفع الحوض بالدمبل|Dumbbell Hip Thrust|db|glutes
dcr|رفع السمانة بالدمبل|Dumbbell Calf Raise|db|legs
dth|ثراستر بالدمبل|Dumbbell Thruster|db|full
dsn|خطف بالدمبل|Dumbbell Snatch|db|full
drr|تجديف رينيغيد|Renegade Row|db|back
dfc|مشي المزارع|Farmer's Carry|db|full
dsb|انحناء جانبي بالدمبل|Dumbbell Side Bend|db|core
dwc|قطع الخشب بالدمبل|Dumbbell Woodchop|db|core
dmc|سحب ميدوز|Meadows Row|db|back
dcsp|ضغط الكتف جالساً بالدمبل|Seated Dumbbell Shoulder Press|db|shoulders
dsqp|ضغط سفين|Svend Press|db|chest
bsq2|سكوات خلفي بالبار|Barbell Back Squat|bb|legs
bfs|سكوات أمامي بالبار|Barbell Front Squat|bb|legs
bbp|ضغط الصدر بالبار|Barbell Bench Press|bb|chest
ibp|ضغط الصدر المائل بالبار|Incline Barbell Bench Press|bb|chest
cgb|ضغط بقبضة ضيقة|Close-Grip Bench Press|bb|arms
ohp|ضغط الكتف بالبار واقفاً|Overhead Press|bb|shoulders
ppr|ضغط بدفع الرجلين|Push Press|bb|shoulders
bdl|ديدلفت بالبار|Barbell Deadlift|bb|back
brdl|ديدلفت روماني بالبار|Barbell Romanian Deadlift|bb|legs
bsdl|ديدلفت سومو|Sumo Deadlift|bb|legs
bbr|تجديف بالبار بانحناء|Barbell Bent-Over Row|bb|back
pdr|تجديف بندلاي|Pendlay Row|bb|back
bcu|بايسبس بالبار|Barbell Curl|bb|arms
ezc|بايسبس بالبار المتعرّج|EZ-Bar Curl|bb|arms
pcu|بايسبس على المسند|Preacher Curl|bb|arms
skc|سكل كراشر|Skull Crusher|bb|arms
bht|رفع الحوض بالبار|Barbell Hip Thrust|bb|glutes
gm|صباح الخير بالبار|Good Morning|bb|legs
blu|طعنات بالبار|Barbell Lunge|bb|legs
bsh|رفع الكتفين بالبار|Barbell Shrug|bb|back
bur|سحب عمودي بالبار|Barbell Upright Row|bb|shoulders
lmp|ضغط لاندماين|Landmine Press|bb|shoulders
lmr|تجديف لاندماين|Landmine Row|bb|back
pwc|باور كلين|Power Clean|bb|full
zsq|سكوات زيرشر|Zercher Squat|bb|legs
kbs|أرجحة الكيتل بيل|Kettlebell Swing|kb|full
kgs|سكوات بالكيتل بيل|Kettlebell Goblet Squat|kb|legs
tgu|النهوض التركي|Turkish Get-up|kb|full
kcp|كلين وضغط بالكيتل بيل|Kettlebell Clean and Press|kb|full
ksn|خطف بالكيتل بيل|Kettlebell Snatch|kb|full
khp|سحب عالٍ بالكيتل بيل|Kettlebell High Pull|kb|back
kwm|طاحونة الهواء بالكيتل بيل|Kettlebell Windmill|kb|core
kdl|ديدلفت بالكيتل بيل|Kettlebell Deadlift|kb|legs
bpa|فتح المطاط للخلف|Band Pull-Apart|band|shoulders
bfp|سحب الوجه بالمطاط|Band Face Pull|band|shoulders
brw|تجديف بالمطاط|Band Row|band|back
bcp|ضغط الصدر بالمطاط|Band Chest Press|band|chest
bsqb|سكوات بالمطاط|Band Squat|band|legs
blw|مشي جانبي بالمطاط|Band Lateral Walk|band|glutes
btp|ترايسبس بالمطاط|Band Triceps Pushdown|band|arms
bcb|بايسبس بالمطاط|Band Curl|band|arms
lpd|سحب أمامي على الجهاز|Lat Pulldown|gym|back
cgpd|سحب أمامي بقبضة ضيقة|Close-Grip Lat Pulldown|gym|back
scr2|تجديف بالكيبل جالساً|Seated Cable Row|gym|back
cfp|سحب الوجه بالكيبل|Cable Face Pull|gym|shoulders
sap|سحب بذراعين مستقيمتين|Straight-Arm Pulldown|gym|back
mrw|تجديف على الجهاز|Machine Row|gym|back
tbr|تجديف تي بار|T-Bar Row|gym|back
apu|عقلة بمساعدة الجهاز|Assisted Pull-up|gym|back
cpm|ضغط الصدر على الجهاز|Machine Chest Press|gym|chest
ipm|ضغط الصدر المائل على الجهاز|Incline Machine Press|gym|chest
pdk|جهاز الفراشة|Pec Deck|gym|chest
ccx|تفتيح بالكيبل|Cable Crossover|gym|chest
lhf|تفتيح بالكيبل من الأسفل للأعلى|Low-to-High Cable Fly|gym|chest
smb|ضغط الصدر على السميث|Smith Machine Bench Press|gym|chest
sms|سكوات على السميث|Smith Machine Squat|gym|legs
lp|دفع الرجلين|Leg Press|gym|legs
hsq|هاك سكوات|Hack Squat|gym|legs
lex|رفرفة أمامية للرجلين|Leg Extension|gym|legs
slc|رفرفة خلفية جالساً|Seated Leg Curl|gym|legs
llc|رفرفة خلفية منبطحاً|Lying Leg Curl|gym|legs
hab|جهاز فتح الورك|Hip Abduction Machine|gym|glutes
had|جهاز ضم الورك|Hip Adduction Machine|gym|legs
scm|رفع السمانة واقفاً على الجهاز|Standing Calf Raise Machine|gym|legs
scs|رفع السمانة جالساً|Seated Calf Raise|gym|legs
gkb|ركلة الأرداف بالكيبل|Cable Glute Kickback|gym|glutes
cpt|سحب الكيبل بين الرجلين|Cable Pull-Through|gym|glutes
bex|تمديد الظهر|Back Extension|gym|back
spm|ضغط الكتف على الجهاز|Machine Shoulder Press|gym|shoulders
clr|رفرفة جانبية بالكيبل|Cable Lateral Raise|gym|shoulders
rpd|فراشة عكسية|Reverse Pec Deck|gym|shoulders
tpd|ترايسبس بالحبل على الكيبل|Rope Triceps Pushdown|gym|arms
cote|ترايسبس خلف الرأس بالكيبل|Overhead Cable Triceps Extension|gym|arms
ccu2|بايسبس بالكيبل|Cable Curl|gym|arms
mpc|بايسبس على جهاز المسند|Machine Preacher Curl|gym|arms
dip|متوازي|Dips|gym|chest
adip|متوازي بمساعدة الجهاز|Assisted Dip|gym|arms
ccn|كرنش بالكيبل|Cable Crunch|gym|core
acm|جهاز البطن|Ab Crunch Machine|gym|core
hlr|رفع الرجلين معلّقاً|Hanging Leg Raise|gym|core
ckr|رفع الركبتين على الكرسي|Captain's Chair Knee Raise|gym|core
cwc|قطع الخشب بالكيبل|Cable Woodchop|gym|core
pal|ضغط بالوف|Pallof Press|gym|core
lpcr|رفع السمانة على دفع الرجلين|Leg Press Calf Raise|gym|legs
tbd|ديدلفت بالبار السداسي|Trap Bar Deadlift|gym|legs
sld|دفع الزلاجة|Sled Push|gym|full
btr|حبال المعركة|Battle Ropes|gym|cardio
mbs|رمي الكرة الطبية|Medicine Ball Slam|gym|full
bxj|قفز على الصندوق|Box Jump|gym|legs
hs|إطالة الخلفية|Hamstring Stretch|st|mob
qs|إطالة الفخذ الأمامي|Quad Stretch|st|mob
hfs|إطالة ثاني الورك|Hip Flexor Stretch|st|mob
pig|وضعية الحمامة|Pigeon Pose|st|mob
chp|وضعية الطفل|Child's Pose|st|mob
cc|القطة والبقرة|Cat-Cow|st|mob
cob|إطالة الكوبرا|Cobra Stretch|st|mob
dcs|إطالة الصدر على الباب|Doorway Chest Stretch|st|mob
xbs|إطالة الكتف عبر الصدر|Cross-Body Shoulder Stretch|st|mob
ots|إطالة الترايسبس فوق الرأس|Overhead Triceps Stretch|st|mob
nks|إطالة الرقبة الجانبية|Neck Side Stretch|st|mob
f4|إطالة الأرداف رقم 4|Figure-4 Glute Stretch|st|mob
bfs2|إطالة الفراشة|Butterfly Stretch|st|mob
cws|إطالة السمانة على الحائط|Calf Wall Stretch|st|mob
obk|دوران الصدر (الكتاب المفتوح)|Open Book Thoracic Rotation|st|mob
wgs|أعظم إطالة في العالم|World's Greatest Stretch|st|mob
ddg|وضعية الكلب المقلوب|Downward Dog|st|mob
sff|الانحناء للأمام جالساً|Seated Forward Fold|st|mob
lst|لف العمود الفقري مستلقياً|Lying Spinal Twist|st|mob
h90|إطالة الورك 90/90|90/90 Hip Stretch|st|mob
frl|فرد العضلات بالرول|Foam Rolling|st|mob`;
const EXDB={};EXDB_SRC.split('\n').forEach(l=>{const[id,ar,en,cat,m]=l.split('|');EXDB[id]={id,ar,en,cat,m}});
/* ربط تمارين البرنامج الأصلي برسوماتها المتحركة */
const EXFIG={dbp:'ua1',bbr:'ua2',dcsp:'ua3',lat:'ua4',bcu:'ua5',dote:'ua6',gsq:'la1',brdl:'la2',rl:'la3',bht:'la4',cr:'la5',pk:'la6',idp:'ub1',dor:'ub2',ohp:'ub3',drf:'ub4',hmc:'ub5',pud:'ub6',bdl:'lb1',dbss:'lb2',dsu:'lb3',sgb:'lb4',scr:'lb5',lr:'lb6',bsq2:'g1',bbp:'g2',pl:'g3',lpd:'g4',scr2:'g5',lp:'g6',lex:'g7',slc:'g8',cpm:'g9',pdk:'g10',tpd:'g11',cfp:'g12',dip:'g13',hsq:'g14',spm:'g15',clr:'g16',hlr:'g17',ccn:'g18',lpcr:'g19',pcu:'g20',pu:'h1',pup:'h2',dsh:'h3',dpo:'h4'};
