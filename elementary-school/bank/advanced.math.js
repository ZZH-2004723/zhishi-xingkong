/* ============================================================
 * 进阶应用题库（数学 · 小学 1—6 年级）—— 参数化题型版
 * 模拟考试每年级段抽 2 题。每个题型是模板：变量有取值池，出题时
 * 随机组合，同一题型能生成多道数字不同的题。
 * 例：小明有 #n# 个苹果，吃了 #m# 个 —— n、m 各有多个取值。
 * 字段：v 变量池；q 题干模板(#变量#占位,{{0}}答案位)；a(v) 答案；
 *       h/e 提示与解析(字符串或函数)；fig(v) 自包含 SVG 配图(随变量变化)。
 * 接口：window.QSDATA.ADV={g12,g34,g56}；window.ADV_MAKE(g) 生成题目对象。
 * ============================================================ */
(function(){
  window.QSDATA=window.QSDATA||{};
  function svg(w,h,inner){return '<svg class="fig" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="xMidYMid meet" role="img">'+inner+'</svg>';}
  function dots(n,x0,y0,per,r,col){var s='',i;for(i=0;i<n;i++){var x=x0+(i%per)*(r*2.6),y=y0+Math.floor(i/per)*(r*2.6);s+='<circle cx="'+x.toFixed(1)+'" cy="'+y+'" r="'+r+'" fill="'+col+'" stroke="rgba(255,255,255,.5)" stroke-width="1"/>';}return s;}
  function lab(x,y,t,sz,col){return '<text x="'+x+'" y="'+y+'" fill="'+(col||'#243049')+'" font-size="'+(sz||14)+'" text-anchor="middle">'+t+'</text>';}

  var g12=[{
v:{n:[7,9,12,15],m:[2,3,4,5]},
q:'小明有 #n# 个苹果，他吃了 #m# 个，还剩下多少个？{{0}} 个',
a:function(v){return v.n-v.m;},
h:'用苹果总数减去吃掉的个数。',
e:function(v){return v.n+' − '+v.m+' = '+(v.n-v.m)+'（个）';}
},
{
v:{n:[5,7,9,11],f:[2,3,4],c:[1,2,3]},
q:'树上原来有 #n# 只小鸟，飞走了 #f# 只，又飞来了 #c# 只。现在树上有 {{0}} 只小鸟。',
a:function(v){return v.n-v.f+v.c;},
h:'先算飞走后剩几只，再加上飞来的。',
e:function(v){return v.n+' − '+v.f+' = '+(v.n-v.f)+'（只），'+(v.n-v.f)+' + '+v.c+' = '+(v.n-v.f+v.c)+'（只）';}
},
{
v:{n:[12,15,18],g:[3,4,5],b:[5,6,7]},
q:'小红有 #n# 颗糖，送给妹妹 #g# 颗，妈妈又买给她 #b# 颗。现在小红有 {{0}} 颗糖。',
a:function(v){return v.n-v.g+v.b;},
h:'送出去要减，买回来要加。',
e:function(v){return v.n+' − '+v.g+' = '+(v.n-v.g)+'，'+(v.n-v.g)+' + '+v.b+' = '+(v.n-v.g+v.b)+'（颗）';}
},
{
v:{n:[9,12,15],o:[4,5,6],c:[6,7,8]},
q:'停车场原来有 #n# 辆车，开走了 #o# 辆，又开来了 #c# 辆。现在停车场有 {{0}} 辆车。',
a:function(v){return v.n-v.o+v.c;},
h:'开走用减法，开来做加法。',
e:function(v){return v.n+' − '+v.o+' = '+(v.n-v.o)+'（辆），'+(v.n-v.o)+' + '+v.c+' = '+(v.n-v.o+v.c)+'（辆）';}
},
{
v:{n:[15,18,20],x:[4,5,6],y:[6,7,8]},
q:'一本故事书有 #n# 页，第一天看了 #x# 页，第二天看了 #y# 页，还有 {{0}} 页没看。',
a:function(v){return v.n-v.x-v.y;},
h:'总页数连续减去两天看的页数。',
e:function(v){return v.n+' − '+v.x+' − '+v.y+' = '+(v.n-v.x-v.y)+'（页）';}
},
{
v:{n:[8,10,12],x:[5,6],y:[3,4]},
q:'篮子里有 #n# 个鸡蛋，妈妈又放进去 #x# 个，一家人吃了 #y# 个。现在篮子里有 {{0}} 个鸡蛋。',
a:function(v){return v.n+v.x-v.y;},
h:'先加放进去的，再减吃掉的。',
e:function(v){return v.n+' + '+v.x+' = '+(v.n+v.x)+'（个），'+(v.n+v.x)+' − '+v.y+' = '+(v.n+v.x-v.y)+'（个）';}
},
{
v:{n:[20,30,50],x:[7,8,9],y:[5,6]},
q:'小刚带了 #n# 元，买文具用去 #x# 元，买零食又用去 #y# 元，还剩 {{0}} 元。',
a:function(v){return v.n-v.x-v.y;},
h:'带的钱依次减去两次花掉的。',
e:function(v){return v.n+' − '+v.x+' − '+v.y+' = '+(v.n-v.x-v.y)+'（元）';}
},
{
v:{f:[4,5,6],b:[6,7,8]},
q:'小朋友排队，小明前面有 #f# 人，后面有 #b# 人。这一队一共有 {{0}} 人。',
a:function(v){return v.f+v.b+1;},
h:'前面的人、后面的人，再加上小明自己。',
e:function(v){return v.f+' + '+v.b+' + 1 = '+(v.f+v.b+1)+'（人），别忘记算上小明自己。';}
},
{
v:{a:[8,10,12],d:[3,4,5]},
q:'第一根绳子长 #a# 米，第二根比第一根长 #d# 米。两根绳子一共长 {{0}} 米。',
a:function(v){return 2*v.a+v.d;},
h:'先求第二根的长度，再求两根的和。',
e:function(v){return '第二根：'+v.a+' + '+v.d+' = '+(v.a+v.d)+'（米），一共：'+v.a+' + '+(v.a+v.d)+' = '+(2*v.a+v.d)+'（米）';}
},
{
v:{n:[9,12,15],d:[5,6,7]},
q:'果园里梨树有 #n# 棵，苹果树比梨树多 #d# 棵。苹果树有 {{0}} 棵。',
a:function(v){return v.n+v.d;},
h:'“比梨树多”就是在梨树基础上加。',
e:function(v){return v.n+' + '+v.d+' = '+(v.n+v.d)+'（棵）';}
},
{
v:{box:[3,4,5],per:[6,7,8],use:[4,5]},
q:'有 #box# 盒彩笔，每盒 #per# 支，用掉了 #use# 支，还剩 {{0}} 支。',
a:function(v){return v.box*v.per-v.use;},
h:'先算一共有多少支，再减去用掉的。',
e:function(v){return v.box+' × '+v.per+' = '+(v.box*v.per)+'（支），'+(v.box*v.per)+' − '+v.use+' = '+(v.box*v.per-v.use)+'（支）';}
},
{
v:{n:[10,12,15],d:[2,3]},
q:'妈妈买了 #n# 个橘子，第一天吃了 #d# 个，第二天吃的和第一天同样多，还剩 {{0}} 个。',
a:function(v){return v.n-2*v.d;},
h:'两天吃的一样多。',
e:function(v){return v.n+' − '+v.d+' − '+v.d+' = '+(v.n-2*v.d)+'（个）';}
},
{
v:{n:[15,18,20],d:[6,7],u:[4,5]},
q:'公交车上原来有 #n# 人，到站下车 #d# 人，又上车 #u# 人。现在车上有 {{0}} 人。',
a:function(v){return v.n-v.d+v.u;},
h:'下车用减法，上车用加法。',
e:function(v){return v.n+' − '+v.d+' = '+(v.n-v.d)+'（人），'+(v.n-v.d)+' + '+v.u+' = '+(v.n-v.d+v.u)+'（人）';}
},
{
v:{n:[7,8,9]},
q:'小华折了 #n# 只纸鹤，小丽折的是小华的 2 倍。两人一共折了 {{0}} 只。',
a:function(v){return 3*v.n;},
h:'先求小丽折了几只，再求两人的总数。',
e:function(v){return '小丽：'+v.n+' × 2 = '+(2*v.n)+'（只），一共：'+v.n+' + '+(2*v.n)+' = '+(3*v.n)+'（只）';}
},
{
v:{seg:[3,4,5],t:[2,3]},
q:'把一根木头锯成 #seg# 段，每锯一次要用 #t# 分钟。一共要用 {{0}} 分钟。',
a:function(v){return (v.seg-1)*v.t;},
h:'锯成 #seg 段只需要锯几次？画一画就知道。',
e:function(v){return '锯成 '+v.seg+' 段只需锯 '+(v.seg-1)+' 次，'+(v.seg-1)+' × '+v.t+' = '+((v.seg-1)*v.t)+'（分钟）';}
},
{
 v:{m:[2,3],n:[2,3,4]},
 fix:function(v){v.R=v.m*(v.m+1)/2*v.n*(v.n+1)/2;},
 q:'下图是由 #m# 行 #n# 列小长方形拼成的大长方形。图中一共有 {{0}} 个长方形。',
 a:function(v){return v.R;},
 h:'长方形个数 =（横向线段数）×（纵向线段数）。',
 e:function(v){return '横向有 1+2+…+#m# = '+(v.m*(v.m+1)/2)+' 条，纵向有 1+2+…+#n# = '+(v.n*(v.n+1)/2)+' 条，共 '+(v.m*(v.m+1)/2)+' × '+(v.n*(v.n+1)/2)+' = '+v.R+'（个）';},
 fig:function(v){var cw=28,ch=24,W=v.n*cw,H=v.m*ch,s='';for(var i=0;i<=v.m;i++)s+='<line x1="20" y1="'+(10+i*ch)+'" x2="'+(20+v.n*cw)+'" y2="'+(10+i*ch)+'" stroke="#fff" stroke-width="1.2"/>';for(var j=0;j<=v.n;j++)s+='<line x1="'+(20+j*cw)+'" y1="10" x2="'+(20+j*cw)+'" y2="'+(10+v.m*ch)+'" stroke="#fff" stroke-width="1.2"/>';return svg(20+v.n*cw+20,10+v.m*ch+16,s);}
},{
 v:{n:[2,3]},
 fix:function(v){v.N=v.n*(v.n+1)*(2*v.n+1)/6;},
 q:'下图是 #n#×#n# 的方格纸。图中一共有 {{0}} 个正方形。',
 a:function(v){return v.N;},
 h:'正方形个数 = 1² + 2² + … + n²。',
 e:function(v){var s='',t=0;for(var i=1;i<=v.n;i++){t+=i*i;s+=(i>1?' + ':'')+i+'²';}return s+' = '+t+'（个）';},
 fig:function(v){var cw=26,W=v.n*cw,s='';for(var i=0;i<=v.n;i++)s+='<line x1="20" y1="'+(10+i*cw)+'" x2="'+(20+W)+'" y2="'+(10+i*cw)+'" stroke="#fff" stroke-width="1.2"/>';for(var j=0;j<=v.n;j++)s+='<line x1="'+(20+j*cw)+'" y1="10" x2="'+(20+j*cw)+'" y2="'+(10+W)+'" stroke="#fff" stroke-width="1.2"/>';return svg(W+40,W+16,s);}
},{
 v:{n:[4,5,6]},
 fix:function(v){v.N=v.n*(v.n-1)/2;},
 q:'一条直线上有 #n# 个点，一共可以数出 {{0}} 条线段。',
 a:function(v){return v.N;},
 h:'每两个点确定一条线段，用组合的方法数。',
 e:function(v){return '线段数 = '+(v.n-1)+' + '+(v.n-2)+' + … + 1 = '+v.n+' × '+(v.n-1)+' ÷ 2 = '+v.N+'（条）';},
 fig:function(v){var gap=180/(v.n-1),s='<line x1="30" y1="40" x2="'+(30+180)+'" y2="40" stroke="#fff" stroke-width="1.5"/>';for(var i=0;i<v.n;i++)s+='<circle cx="'+(30+i*gap)+'" cy="40" r="4" fill="#ffd666"/>';return svg(240,80,s+lab(120,70,'直线上有 '+v.n+' 个点',12));}
},{
 v:{n:[3,4,5]},
 fix:function(v){v.N=v.n*(v.n-1)/2;},
 q:'从一点引出 #n# 条射线，一共组成 {{0}} 个角。',
 a:function(v){return v.N;},
 h:'每两条射线组成一个角。',
 e:function(v){return '角数 = '+(v.n-1)+' + '+(v.n-2)+' + … + 1 = '+v.n+' × '+(v.n-1)+' ÷ 2 = '+v.N+'（个）';},
 fig:function(v){var s='',x=120,y=80,L=60;for(var i=0;i<v.n;i++){var a=Math.PI*i/(v.n-1);s+='<line x1="'+x+'" y1="'+y+'" x2="'+(x+L*Math.cos(a))+'" y2="'+(y-L*Math.sin(a))+'" stroke="#fff" stroke-width="1.5"/>';}return svg(240,100,s+lab(120,96,'从一点引出 '+v.n+' 条射线',12));}
},{
 v:{n:[4,5,6]},
 fix:function(v){v.N=v.n*(v.n-1)/2;},
 q:'#n# 个小朋友两两握手一次，一共握手 {{0}} 次。',
 a:function(v){return v.N;},
 h:'每两人握一次，不重复也不遗漏。',
 e:function(v){return '握手次数 = '+(v.n-1)+' + '+(v.n-2)+' + … + 1 = '+v.n+' × '+(v.n-1)+' ÷ 2 = '+v.N+'（次）';},
 fig:function(v){var s='',cx=120,cy=55,R=38;for(var i=0;i<v.n;i++){var a=2*Math.PI*i/v.n;s+='<circle cx="'+(cx+R*Math.cos(a)).toFixed(1)+'" cy="'+(cy+R*Math.sin(a)).toFixed(1)+'" r="6" fill="#9df"/>';}return svg(240,100,s+lab(120,96,v.n+' 个小朋友两两握手',12));}
},{
 v:{n:[2,3,4]},
 fix:function(v){v.N={2:5,3:13,4:27}[v.n];},
 bonus:true,
 q:'大三角形的每边被平均分成 #n# 段，画成小三角形网格（如图）。图中一共有 {{0}} 个三角形。',
 a:function(v){return v.N;},
 h:'按大小分类数：小三角形、中三角形、大三角形，别遗漏。',
 e:function(v){var parts={2:'4 个小 + 1 个大',3:'9 个小 + 3 个中 + 1 个大',4:'16 个小 + 7 个中 + 3 个较大 + 1 个大'};return '分大小数：'+parts[v.n]+' = '+v.N+'（个）';},
 fig:function(v){var n=v.n,h=30*n,W=60*n,pts=[],s='';for(var r=0;r<n;r++){for(var c=0;c<=r;c++){pts.push([W/2+(c-r/2)*h,10+r*h]);}}
   // 小三角网格：正向
   for(var r=0;r<n;r++){for(var c=0;c<=r;c++){var x=W/2+(c-r/2)*h,y=10+r*h;s+='<path d="M'+x+','+y+' L'+(x+h/2)+','+(y+h)+' L'+(x-h/2)+','+(y+h)+' Z" fill="rgba(120,220,255,.18)" stroke="#fff" stroke-width="1"/>';}}
   return svg(W,10+n*h+14,s+lab(W/2,10+n*h+12,'每边 '+n+' 段',12));}
}];

  var g34=[{
 v:{a:[50,55,60,65],b:[60,65,70,75]},
 q:'一个三角形，其中一个角是 #a#°，另一个角是 #b#°。第三个角是 {{0}}°。',
 a:function(v){return 180-v.a-v.b;},
 h:'三角形三个内角的和是 180°。',
 e:function(v){return '180° − '+v.a+'° − '+v.b+'° = '+(180-v.a-v.b)+'°';},
 fig:function(v){return svg(210,120,'<path d="M105,20 L25,100 L185,100 Z" fill="rgba(120,220,255,.15)" stroke="#78dcff" stroke-width="2"/>'+lab(105,48,v.a+'°',12,'#243049')+lab(48,92,v.b+'°',12,'#243049')+lab(160,92,'?°',14,'#243049')+lab(105,114,'三角形内角和 180°',11));}
},
{
 v:{L:[12,24,36]},
 q:'一条绳子长 #L# 米。第一次用去了全长的 1/3，第二次用去了全长的 1/4。现在还剩 {{0}} 米。',
 a:function(v){return v.L*5/12;},
 h:'分别算出两次用去的长度，再从总长里减去。',
 e:function(v){return '第一次：'+v.L+' ÷ 3 = '+(v.L/3)+'（米），第二次：'+v.L+' ÷ 4 = '+(v.L/4)+'（米），还剩 '+v.L+' − '+(v.L/3)+' − '+(v.L/4)+' = '+(v.L*5/12)+'（米）';}
},
{
 v:{top:[80,100,60,40]},
 q:'一个等腰三角形的顶角是 #top#°，它的一个底角是 {{0}}°。',
 a:function(v){return (180-v.top)/2;},
 h:'两个底角相等，先用 180° 减去顶角再平分。',
 e:function(v){return '(180° − '+v.top+'°) ÷ 2 = '+((180-v.top)/2)+'°';},
fig:function(v){return svg(210,120,'<path d="M105,20 L25,100 L185,100 Z" fill="rgba(255,214,102,.15)" stroke="#243049" stroke-width="2"/><path d="M105,20 L105,100" stroke="#fff" stroke-dasharray="4" stroke-width="1"/>'+lab(105,44,v.top+'°',12,'#243049')+lab(50,92,'?°',12,'#243049')+lab(160,92,'?°',12,'#243049')+lab(105,114,'两底角相等',11));}
},
{
 v:{P:[24,36,48]},
 q:'一个长方形的周长是 #P# 厘米，长是宽的 2 倍。它的宽是 {{0}} 厘米。',
 a:function(v){return v.P/6;},
 h:'周长 =（长 + 宽）× 2，先把长换成 2 个宽来想。',
 e:function(v){return '长 + 宽 = '+v.P+' ÷ 2 = '+(v.P/2)+'（厘米），宽 = '+(v.P/2)+' ÷ 3 = '+(v.P/6)+'（厘米）';},
 fig:function(v){var W=v.P/6*7,H=v.P/6*14;return svg(220,120,'<rect x="'+(110-W/2)+'" y="'+(22+(60-H/2))+'" width="'+W+'" height="'+H+'" fill="rgba(255,214,102,.2)" stroke="#ffd666" stroke-width="2"/>'+lab(110,112,'周长 '+v.P+' 厘米　长是宽的 2 倍',12));}
},
{
 v:{s:[6,8,10],L:[8,10,12]},
 q:'用一根铁丝围成边长 #s# 厘米的正方形，改围成长 #L# 厘米的长方形，这个长方形的宽是 {{0}} 厘米。',
 a:function(v){return 2*v.s-v.L;},
 h:'铁丝长度不变，先求出周长。',
 e:function(v){return '周长：'+v.s+' × 4 = '+(4*v.s)+'（厘米），长 + 宽 = '+(2*v.s)+'，宽 = '+(2*v.s)+' − '+v.L+' = '+(2*v.s-v.L)+'（厘米）';},
 fig:function(v){return svg(230,110,'<rect x="24" y="24" width="'+(v.s*8)+'" height="'+(v.s*8)+'" fill="rgba(255,214,102,.2)" stroke="#ffd666" stroke-width="2"/>'+lab(24+v.s*4,18,'正方形边长 '+v.s,11)+'<rect x="130" y="34" width="'+(v.L*7)+'" height="'+((2*v.s-v.L)*7)+'" fill="rgba(120,220,255,.25)" stroke="#78dcff" stroke-width="2"/>'+lab(130+v.L*3.5,18,'长 '+v.L,11)+lab(115,104,'同一根铁丝，周长不变',12));}
},
{
 v:{T:[120,180,240]},
 q:'一本书有 #T# 页，第一天看了全书的 1/4，第二天看了全书的 1/3，还剩 {{0}} 页没看。',
 a:function(v){return v.T*5/12;},
 h:'先分别算出两天看的页数。',
 e:function(v){return '第一天：'+v.T+' ÷ 4 = '+(v.T/4)+'（页），第二天：'+v.T+' ÷ 3 = '+(v.T/3)+'（页），还剩 '+v.T+' − '+(v.T/4)+' − '+(v.T/3)+' = '+(v.T*5/12)+'（页）';}
},
{
 v:{T:[48,60,72]},
 q:'果园里苹果树的棵数是梨树的 3 倍，两种树一共 #T# 棵。苹果树有 {{0}} 棵。',
 a:function(v){return v.T*3/4;},
 h:'把梨树看作 1 份，苹果树是 3 份，一共 4 份。',
 e:function(v){return '1 份：'+v.T+' ÷ 4 = '+(v.T/4)+'（棵），苹果树：'+(v.T/4)+' × 3 = '+(v.T*3/4)+'（棵）';}
},
{
 v:{m:[3,4],h:[4,5],per:[6,8,10,12]},
 fix:function(v){v.p=v.m*v.h*v.per;},
 q:'#m# 台机器 #h# 小时加工 #p# 个零件，1 台机器 1 小时加工 {{0}} 个零件。',
 a:function(v){return v.per;},
 h:'先算 #m 台 1 小时加工多少，再算 1 台 1 小时。',
 e:function(v){return v.p+' ÷ '+v.h+' = '+(v.p/v.h)+'（个），'+(v.p/v.h)+' ÷ '+v.m+' = '+v.per+'（个）';}
},
{
 v:{L:[15,18,20],W:[8,10,12]},
 q:'一个长方形花坛长 #L# 米、宽 #W# 米，沿着花坛走 2 圈，一共走了 {{0}} 米。',
 a:function(v){return (v.L+v.W)*4;},
 h:'先求一圈的长度（周长），再乘 2。',
 e:function(v){return '一圈：('+v.L+' + '+v.W+') × 2 = '+((v.L+v.W)*2)+'（米），2 圈：'+((v.L+v.W)*2)+' × 2 = '+((v.L+v.W)*4)+'（米）';}
},
{
 v:{r:[60,80,100]},
 q:'小明读一本故事书，已读的页数是未读的 2 倍。已知已读 #r# 页，还没读的有 {{0}} 页。',
 a:function(v){return v.r/2;},
 h:'已读是未读的 2 倍，反过来未读就是已读的一半。',
 e:function(v){return v.r+' ÷ 2 = '+(v.r/2)+'（页）';}
},
{
 v:{P:[36,48,60]},
 q:'用一根 #P# 厘米的铁丝围成一个长方形，长是宽的 2 倍。这个长方形的面积是 {{0}} 平方厘米。',
 a:function(v){var w=v.P/6;return 2*w*w;},
 h:'先由周长求出长和宽，再算面积。',
 e:function(v){var w=v.P/6;return '长 + 宽 = '+v.P+' ÷ 2 = '+(v.P/2)+'，宽 = '+(v.P/2)+' ÷ 3 = '+w+'，长 = '+(2*w)+'，面积 = '+(2*w)+' × '+w+' = '+(2*w*w)+'（平方厘米）';}
},
{
 v:{d:[120,180,240]},
 q:'商店运来的苹果比香蕉多 #d# 千克，苹果的质量是香蕉的 3 倍。香蕉有 {{0}} 千克。',
 a:function(v){return v.d/2;},
 h:'苹果比香蕉多出的部分，正好是香蕉的 2 倍。',
 e:function(v){return v.d+' ÷ (3 − 1) = '+(v.d/2)+'（千克）';}
},
{
 v:{s:[8,10,12]},
 q:'一个边长 #s# 厘米的正方形，沿中线剪成两个完全相同的长方形，每个长方形的周长是 {{0}} 厘米。',
 a:function(v){return v.s*3;},
 h:'想一想剪开后的长方形长是多少、宽是多少。',
 e:function(v){return '每个长方形长 '+v.s+' 厘米、宽 '+(v.s/2)+' 厘米，周长 = ('+v.s+' + '+(v.s/2)+') × 2 = '+(v.s*3)+'（厘米）';},
fig:function(v){var w=v.s*6;return svg(220,120,'<rect x="'+(110-w/2)+'" y="20" width="'+w+'" height="'+w+'" fill="rgba(255,214,102,.15)" stroke="#243049" stroke-width="2"/><line x1="110" y1="20" x2="110" y2="'+(20+w)+'" stroke="#ff4d6d" stroke-width="2" stroke-dasharray="4"/>'+lab(110,114,'边长 '+v.s+' 厘米，沿中线剪开',12));}
},
{
 v:{n:[24,28,40]},
 q:'四(1)班有男生 #n# 人，女生人数比男生少 1/4。女生有 {{0}} 人。',
 a:function(v){return v.n*3/4;},
 h:'先算出男生人数的 1/4 是多少。',
 e:function(v){return v.n+' ÷ 4 = '+(v.n/4)+'（人），女生：'+v.n+' − '+(v.n/4)+' = '+(v.n*3/4)+'（人）';}
},
{
 v:{t:[3,4],dist:[180,240],T:[5,6]},
 q:'一列火车 #t# 小时行驶 #dist# 千米。照这样的速度，#T# 小时可以行驶 {{0}} 千米。',
 a:function(v){return v.dist/v.t*v.T;},
 h:'先求 1 小时行驶多少千米。',
 e:function(v){return '每小时：'+v.dist+' ÷ '+v.t+' = '+(v.dist/v.t)+'（千米），'+v.T+' 小时：'+(v.dist/v.t)+' × '+v.T+' = '+(v.dist/v.t*v.T)+'（千米）';}
},
{
 v:{P:[18,24,30]},
 q:'把两个完全相同的长方形上下拼成一个大长方形。每个小长方形的周长是 #P# 厘米，长是宽的 2 倍。拼成的大长方形周长是 {{0}} 厘米。',
 a:function(v){return 8*(v.P/6);},
 h:'先由小长方形周长求出长和宽，再看拼成的大长方形长宽各是多少。',
 e:function(v){var w=v.P/6;return '小长方形：长 + 宽 = '+v.P+' ÷ 2 = '+(v.P/2)+'，宽 = '+w+'，长 = '+(2*w)+'。上下拼成大长方形后长 '+(2*w)+' 厘米、宽 '+(2*w)+' 厘米，周长 = '+(2*w)+' × 4 = '+(8*w)+'（厘米）';},
fig:function(v){var w=v.P/6,W=2*w*4,H=2*w*4;return svg(230,150,'<rect x="'+(115-W/2)+'" y="16" width="'+W+'" height="'+(H/2)+'" fill="rgba(255,140,200,.45)" stroke="#ff8cc8" stroke-width="2.5"/><rect x="'+(115-W/2)+'" y="'+(16+H/2)+'" width="'+W+'" height="'+(H/2)+'" fill="rgba(120,220,255,.45)" stroke="#78dcff" stroke-width="2.5"/>'+lab(115,138,'长 '+(2*w)+' 厘米，宽 '+(2*w)+' 厘米',12));}
},
{
 v:{n:[10,12,15],r:[5,6,7,8,9]},
 fix:function(v){v.s=8*v.r-3*v.n;},
 q:'一次答题共 #n# 题，答对一题得 5 分，答错一题扣 3 分。小明全部答完，得了 #s# 分。他答对了 {{0}} 题。',
 a:function(v){return v.r;},
 h:'假设全答对，再用差量换算。',
 e:function(v){return '假设全对得 '+5*v.n+' 分，实际少了 '+(5*v.n-v.s)+' 分；每错一题少 5+3=8 分，答错 '+(5*v.n-v.s)+'/8 = '+(v.n-v.r)+' 题，答对 '+v.r+' 题';}
},{
 v:{k:[2,3,4],m:[8,12,15,20]},
 fix:function(v){v.s=v.m*(v.k+1);v.big=v.m*v.k;},
 q:'两个数的和是 #s#，大数是小数的 #k# 倍。大数是 {{0}}，小数是 {{1}}。',
 a:function(v){return [v.big,v.m];},
 h:'把小数看作 1 份，大数是 k 份，一共 k+1 份。',
 e:function(v){return '小数 = '+v.s+' ÷ '+(v.k+1)+' = '+v.m+'，大数 = '+v.m+' × '+v.k+' = '+v.big;},
 validate:function(v){return function(vals){return parseAnswer(vals[0])===parseAnswer(v.big)&&parseAnswer(vals[1])===parseAnswer(v.m);};}
},{
 v:{k:[2,3,4],m:[8,12,15,20]},
 fix:function(v){v.d=v.m*(v.k-1);v.big=v.m*v.k;},
 q:'两个数的差是 #d#，大数是小数的 #k# 倍。大数是 {{0}}，小数是 {{1}}。',
 a:function(v){return [v.big,v.m];},
 h:'把小数看作 1 份，大数比小数多 k−1 份。',
 e:function(v){return '小数 = '+v.d+' ÷ '+(v.k-1)+' = '+v.m+'，大数 = '+v.m+' × '+v.k+' = '+v.big;},
 validate:function(v){return function(vals){return parseAnswer(vals[0])===parseAnswer(v.big)&&parseAnswer(vals[1])===parseAnswer(v.m);};}
},{
 v:{x:[5,6,8,10],a:[3,5,7],b:[2,3,4],c:[4,6,8]},
 fix:function(v){v.d=(v.x+v.a)*v.b-v.c;},
 q:'一个数加上 #a#，再乘 #b#，然后减去 #c#，结果是 #d#。这个数原来是 {{0}}。',
 a:function(v){return v.x;},
 h:'从结果倒着往回推：减变加、乘变除。',
 e:function(v){return '倒推：('+v.d+' + '+v.c+') ÷ '+v.b+' − '+v.a+' = '+v.x;},
 fig:function(v){return svg(260,90,'<rect x="20" y="24" width="48" height="30" rx="6" fill="rgba(255,214,102,.35)" stroke="#ffd666"/>'+lab(44,44,'原数',12,'#243049')+lab(84,44,'+'+v.a,12,'#243049')+'<rect x="108" y="24" width="48" height="30" rx="6" fill="rgba(120,220,255,.3)" stroke="#78dcff"/>'+lab(132,44,'×'+v.b,12,'#243049')+lab(172,44,'−'+v.c,12,'#243049')+lab(210,44,'='+v.d,12,'#243049')+lab(130,76,'从右往左倒推',12));}
},{
 v:{L:[40,50,60,80],d:[5,10]},
 fix:function(v){v.n=v.L/v.d+1;},
 q:'一条路长 #L# 米，每隔 #d# 米栽一棵树，两端都栽。一共栽 {{0}} 棵树。',
 a:function(v){return v.n;},
 h:'两端都栽时，棵数 = 间隔数 + 1。',
 e:function(v){return '间隔数 = '+v.L+' ÷ '+v.d+' = '+(v.n-1)+'，两端都栽：棵数 = '+(v.n-1)+' + 1 = '+v.n+'（棵）';},
 fig:function(v){var s='<line x1="20" y1="45" x2="240" y2="45" stroke="#fff" stroke-width="2"/>';for(var i=0;i<v.n;i++)s+='<circle cx="'+(20+i*220/(v.n-1))+'" cy="45" r="5" fill="#8f6"/>';return svg(260,85,s+lab(130,74,'路长 '+v.L+' 米，每隔 '+v.d+' 米一棵',12));}
},{
 v:{c:[3,4,5,6],r:[5,6,7,8]},
 fix:function(v){v.h=v.c+v.r;v.f=2*v.c+4*v.r;},
 bonus:true,
 q:'笼子里有鸡和兔，一共有 #h# 个头、#f# 条腿。鸡有 {{0}} 只，兔有 {{1}} 只。',
 a:function(v){return [v.c,v.r];},
 h:'提示：每只鸡有 2 条腿，每只兔有 4 条腿。假设全是鸡，先算出兔的只数。',
 e:function(v){return '假设全是鸡：'+(2*v.h)+' 条腿，比实际少 '+(v.f-2*v.h)+' 条；每只兔多 2 条腿，兔 = '+(v.f-2*v.h)+' ÷ 2 = '+v.r+' 只，鸡 = '+v.h+' − '+v.r+' = '+v.c+' 只';},
 validate:function(v){return function(vals){return parseAnswer(vals[0])===parseAnswer(v.c)&&parseAnswer(vals[1])===parseAnswer(v.r);};}
}];

  var g56=[{
 v:{t:[36,48,60]},
 q:'一个数加上它的 1/5 等于 #t#。这个数是 {{0}}。',
 a:function(v){return v.t*5/6;},
 h:'设这个数为 x，则 x + x/5 = #t#。',
 e:function(v){return 'x + x/5 = '+v.t+' → 6x/5 = '+v.t+' → x = '+v.t+' × 5/6 = '+(v.t*5/6);}
},
{
 v:{S:[64,100,144]},
 q:'一个正方形的面积是 #S# 平方厘米。如图，弧线是以正方形左下角为圆心、以边长为半径画出的四分之一圆。阴影部分的面积是 {{0}} 平方厘米。（π 取 3.14）',
 a:function(v){var side=Math.sqrt(v.S);return +(v.S-3.14*side*side/4).toFixed(2);},
 h:'阴影 = 正方形面积 − 四分之一圆的面积。先由面积求出边长。',
 e:function(v){var side=Math.sqrt(v.S),q=3.14*side*side/4;return '边长 = '+side+' 厘米；四分之一圆面积 = 3.14 × '+side+' × '+side+' ÷ 4 = '+q.toFixed(2)+'；阴影 = '+v.S+' − '+q.toFixed(2)+' = '+(v.S-q).toFixed(2)+'（平方厘米）';},
fig:function(v){var sd=Math.sqrt(v.S);return svg(180,180,'<path d="M20,20 L160,20 L160,160 L20,160 Z" fill="rgba(255,255,255,.06)" stroke="#243049" stroke-width="2"/><path d="M20,160 A140,140 0 0,0 160,20 L160,160 Z" fill="rgba(120,220,255,.35)"/>'+lab(90,176,'正方形面积 '+v.S+'，边长 '+sd,11));}
},
{
 v:{left:[48,60,72]},
 q:'一个工程队修一条公路。第一天修了全长的 1/4，第二天修了剩下部分的 1/3。这时还剩 #left# 米没有修。这条公路全长 {{0}} 米。',
 a:function(v){return v.left*2;},
 h:'画线段图：先求两天一共修了全长的几分之几。',
 e:function(v){return '第一天修 1/4，剩 3/4；第二天修 (3/4)×(1/3)=1/4；两天共修 1/2，还剩 1/2 对应 '+v.left+' 米，全长 = '+v.left+' ÷ 1/2 = '+(v.left*2)+'（米）';}
},
{
 v:{d:[12,18,24]},
 q:'一个数的 3/4 比它的 1/2 多 #d#。这个数是 {{0}}。',
 a:function(v){return v.d*4;},
 h:'设这个数为 x，则 3x/4 − x/2 = #d#。',
 e:function(v){return '3x/4 − 2x/4 = x/4 = '+v.d+'，所以 x = '+v.d+' × 4 = '+(v.d*4);}
},
{
 v:{r:[3,4,5]},
 q:'一个圆的半径是 #r# 厘米，它的面积是 {{0}} 平方厘米。（π 取 3.14）',
 a:function(v){return +(3.14*v.r*v.r).toFixed(2);},
 h:'圆的面积 = π × 半径 × 半径。',
 e:function(v){return '3.14 × '+v.r+' × '+v.r+' = '+(3.14*v.r*v.r).toFixed(2)+'（平方厘米）';},
fig:function(v){var R=v.r*14;return svg(170,150,'<circle cx="85" cy="70" r="'+R+'" fill="rgba(120,220,255,.25)" stroke="#78dcff" stroke-width="2"/><line x1="85" y1="70" x2="'+(85+R)+'" y2="70" stroke="#243049" stroke-width="2"/>'+lab(85+R/2,62,'r='+v.r,12,'#243049')+lab(85,142,'S = πr²',13));}
},
{
 v:{after:[120,150,180]},
 q:'一件商品涨价 1/5 后是 #after# 元，这件商品原价是 {{0}} 元。',
 a:function(v){return v.after*5/6;},
 h:'设原价 x 元，涨价 1/5 后是 x×(1+1/5)。',
 e:function(v){return 'x × 6/5 = '+v.after+'，x = '+v.after+' ÷ 6/5 = '+(v.after*5/6)+'（元）';}
},
{
 v:{s:[64,80,96]},
 q:'甲、乙两个数的比是 3∶5，它们的和是 #s#。乙数是 {{0}}。',
 a:function(v){return v.s*5/8;},
 h:'把和按 3∶5 分成 8 份。',
 e:function(v){return '1 份 = '+v.s+' ÷ 8 = '+(v.s/8)+'，乙数 = '+(v.s/8)+' × 5 = '+(v.s*5/8);}
},
{
 v:{a:[10,12],b:[15,20]},
 q:'一项工程，甲队单独做 #a# 天完成，乙队单独做 #b# 天完成。两队合作 {{0}} 天完成。',
 a:function(v){return +(v.a*v.b/(v.a+v.b)).toFixed(2);},
 h:'把总工程量看作 1，甲每天做 1/#a#，乙每天做 1/#b#。',
 e:function(v){var x=(v.a*v.b/(v.a+v.b)).toFixed(2);return '合作效率 = 1/'+v.a+' + 1/'+v.b+' = '+(1/v.a+1/v.b).toFixed(4)+'，需要 1 ÷ 效率 ≈ '+x+'（天）';}
},
{
 v:{base:[8,10,12],h:[5,6,7]},
 q:'一个三角形的底是 #base# 厘米、高是 #h# 厘米。与它等底等高的平行四边形面积是 {{0}} 平方厘米。',
 a:function(v){return v.base*v.h;},
 h:'平行四边形面积是与它等底等高三角形面积的 2 倍。',
 e:function(v){return '三角形面积 = '+v.base+' × '+v.h+' ÷ 2 = '+(v.base*v.h/2)+'，平行四边形 = '+(v.base*v.h/2)+' × 2 = '+(v.base*v.h)+'（平方厘米）';}
},
{
 v:{p:[40,25,20],val:[24,30,40]},
 q:'某数的 #p#% 是 #val#，这个数的 75% 是 {{0}}。',
 a:function(v){return +(v.val/(v.p/100)*0.75).toFixed(2);},
 h:'先由 #p#% 对应 #val# 求出这个数。',
 e:function(v){var x=v.val/(v.p/100);return '这个数 = '+v.val+' ÷ '+v.p+'% = '+x+'，'+x+' × 75% = '+(x*0.75).toFixed(2);}
},
{
 v:{R:[5,6],r:[3,4]},
 q:'一个圆环，外圆半径 #R# 厘米，内圆半径 #r# 厘米。圆环的面积是 {{0}} 平方厘米。（π 取 3.14）',
 a:function(v){return +(3.14*(v.R*v.R-v.r*v.r)).toFixed(2);},
 h:'圆环面积 = 外圆面积 − 内圆面积。',
 e:function(v){return '3.14 × '+v.R+' × '+v.R+' − 3.14 × '+v.r+' × '+v.r+' = 3.14 × ('+(v.R*v.R)+' − '+(v.r*v.r)+') = '+(3.14*(v.R*v.R-v.r*v.r)).toFixed(2)+'（平方厘米）';},
fig:function(v){var RO=v.R*13,RI=v.r*13;return svg(160,150,'<circle cx="80" cy="72" r="'+RO+'" fill="rgba(120,220,255,.3)" stroke="#78dcff" stroke-width="2"/><circle cx="80" cy="72" r="'+RI+'" fill="#0a1030" stroke="#ff9ec4" stroke-width="2"/>'+lab(80,142,'外 R='+v.R+'　内 r='+v.r,12,'#243049'));}
},
{
 v:{d:[10,12]},
 q:'在一个长方形内画一个最大的半圆，半圆的直径等于 #d# 厘米。这个半圆的面积是 {{0}} 平方厘米。（π 取 3.14）',
 a:function(v){var r=v.d/2;return +(3.14*r*r/2).toFixed(2);},
 h:'半圆直径 #d 厘米，先求半径。',
 e:function(v){var r=v.d/2;return '半径 = '+v.d+' ÷ 2 = '+r+'（厘米），半圆面积 = 3.14 × '+r+' × '+r+' ÷ 2 = '+(3.14*r*r/2).toFixed(2)+'（平方厘米）';},
 fig:function(v){var r=v.d*8;return svg(240,130,'<path d="M20,100 A'+r+','+r+' 0 0,1 '+(20+2*r)+',100 Z" fill="rgba(120,220,255,.35)" stroke="#78dcff" stroke-width="2"/><line x1="20" y1="100" x2="'+(20+2*r)+'" y2="100" stroke="#ffd666" stroke-width="2"/>'+lab(20+r,120,'直径 '+v.d+' 厘米',12));}
},
{
 v:{t:[3,4],f:[4,3]},
 q:'一项工作，甲 #t# 小时完成了它的 1/#f#。照这样计算，完成全部工作要 {{0}} 小时。',
 a:function(v){return v.t*v.f;},
 h:'先求完成全部需要几个这样的 #t 小时。',
 e:function(v){return '1 ÷ 1/'+v.f+' = '+v.f+'，'+v.f+' × '+v.t+' = '+(v.t*v.f)+'（小时）';}
},
{
 v:{s:[4,6,8]},
 q:'如图，正方形边长为 #s# 厘米，以左下角为圆心、边长为半径画四分之一圆。图中阴影（扇形以外、正方形以内部分）的面积是 {{0}} 平方厘米。（π 取 3.14）',
 a:function(v){return +(v.s*v.s-3.14*v.s*v.s/4).toFixed(2);},
 h:'阴影 = 正方形面积 − 四分之一圆面积。',
 e:function(v){var q=3.14*v.s*v.s/4;return '正方形 = '+v.s+' × '+v.s+' = '+(v.s*v.s)+'；四分之一圆 = 3.14 × '+v.s+' × '+v.s+' ÷ 4 = '+q.toFixed(2)+'；阴影 = '+(v.s*v.s)+' − '+q.toFixed(2)+' = '+(v.s*v.s-q).toFixed(2)+'（平方厘米）';},
fig:function(v){return svg(180,180,'<path d="M20,20 L160,20 L160,160 L20,160 Z" fill="rgba(255,255,255,.06)" stroke="#243049" stroke-width="2"/><path d="M20,160 A140,140 0 0,0 160,20 L160,160 Z" fill="rgba(120,220,255,.35)"/>'+lab(90,176,'边长 '+v.s+' 厘米',12));}
},
{
 v:{first:[2000,2500,3000]},
 q:'小明第一年存了 #first# 元，比第二年多 1/4。两年一共存了 {{0}} 元。',
 a:function(v){return v.first+v.first/1.25;},
 h:'“第一年比第二年多 1/4”是把第二年看作单位“1”。',
 e:function(v){var s=v.first/1.25;return '第二年 = '+v.first+' ÷ (1 + 1/4) = '+s+'（元），两年共 '+v.first+' + '+s+' = '+(v.first+s)+'（元）';}
},
{
 v:{d:[7,8,9],m:[1,2,3,4,5,6,8,10]},
 fix:function(v){v.orig=v.m*100;v.now=v.m*10*v.d;},
 q:'一件商品打 #d# 折后的现价是 #now# 元，这件商品的原价是多少元？{{0}} 元',
 a:function(v){return v.orig;},
 h:'打 #d# 折就是按原价的 #d#/10 出售，已知现价求原价用除法。',
 e:function(v){return '原价 = 现价 ÷ ('+v.d+' ÷ 10) = '+v.now+' ÷ '+(v.d/10)+' = '+v.orig+'（元）';}
},
{
 v:{c:[80,100,120,150],m:[120,150,180,200],d:[7,8,9]},
 fix:function(v){v.p=v.m*v.d/10;v.profit=v.p-v.c;},
 q:'一件商品进价 #c# 元，标价 #m# 元，按标价打 #d# 折出售。卖出一件可赚 {{0}} 元。',
 a:function(v){return v.profit;},
 h:'先算折后售价，再减进价。',
 e:function(v){return '售价 = '+v.m+' × '+(v.d/10)+' = '+v.p+' 元，利润 = '+v.p+' − '+v.c+' = '+v.profit+'（元）';}
},{
 v:{a:[200,300,400],p:[10,15,20,25],b:[50,100,200]},
 fix:function(v){v.salt=v.a*v.p/100;v.new=(v.salt/(v.a+v.b)*100).toFixed(1);},
 q:'有 #a# 克浓度为 #p#% 的盐水，加入 #b# 克水。这时盐水的浓度约是 {{0}}%。（保留一位小数）',
 a:function(v){return +v.new;},
 h:'盐的质量不变，只算盐占新盐水的百分比。',
 e:function(v){return '盐 = '+v.a+' × '+v.p+'% = '+v.salt+' 克，新盐水 = '+(v.a+v.b)+' 克，浓度 = '+v.salt+' ÷ '+(v.a+v.b)+' ≈ '+v.new+'%';}
},{
 v:{v1:[40,50,60],v2:[40,50,60,80],t:[2,3,4]},
 fix:function(v){v.s=(v.v1+v.v2)*v.t;},
 q:'甲、乙两地相距 #s# 千米。两辆车同时从两地相对开出，速度分别是 #v1# 千米/时和 #v2# 千米/时。{{0}} 小时后两车相遇。',
 a:function(v){return v.t;},
 h:'相遇时间 = 路程 ÷ 速度和。',
 e:function(v){return '速度和 = '+v.v1+' + '+v.v2+' = '+(v.v1+v.v2)+' 千米/时，相遇时间 = '+v.s+' ÷ '+(v.v1+v.v2)+' = '+v.t+'（小时）';},
 fig:function(v){return svg(260,80,'<line x1="30" y1="42" x2="230" y2="42" stroke="#fff" stroke-width="2"/>'+lab(30,62,'甲',12,'#243049')+lab(230,62,'乙',12,'#243049')+lab(130,30,'相距 '+v.s+' 千米',12)+lab(130,74,'相向而行',12));}
},{
 v:{A:[2,3],B:[3,4],C:[4,5],k:[10,15,20]},
 fix:function(v){v.sum=v.A+v.B+v.C;v.s=v.sum*v.k;v.a1=v.A*v.k;v.a2=v.B*v.k;v.a3=v.C*v.k;},
 q:'把 #s# 按 #A#∶#B#∶#C# 分成三份，三份分别是 {{0}}、{{1}}、{{2}}。',
 a:function(v){return [v.a1,v.a2,v.a3];},
 h:'先求总份数，再求每份是多少。',
 e:function(v){return '总份数 = '+v.A+'+'+v.B+'+'+v.C+' = '+v.sum+'，每份 = '+v.s+' ÷ '+v.sum+' = '+v.k+'，三份为 '+v.a1+'、'+v.a2+'、'+v.a3;},
 validate:function(v){return function(vals){return parseAnswer(vals[0])===parseAnswer(v.a1)&&parseAnswer(vals[1])===parseAnswer(v.a2)&&parseAnswer(vals[2])===parseAnswer(v.a3);};}
},{
 v:{x:[24,36,48,60]},
 fix:function(v){v.d=v.x*3/4-v.x/2;},
 q:'一个数的 3/4 比它的 1/2 多 #d#。这个数是 {{0}}。',
 a:function(v){return v.x;},
 h:'设这个数为 x，列方程 3x/4 − x/2 = d。',
 e:function(v){return '3x/4 − 2x/4 = x/4 = '+v.d+'，所以 x = '+v.d+' × 4 = '+v.x;}
},{
 v:{x:[60,80,90,120],a:[3,4,5,6],b:[10,15,20,25],c:[3,4]},
 fix:function(v){
  /* 全程整数运算，避免 1-1/3 这类浮点导致 60.000000000000014 */
  var as=[3,4,5,6].filter(function(k){return v.x%k===0;});   /* 选能整除原水量的分母 */
  v.a=as[Math.floor(Math.random()*as.length)]||v.a;
  var day1=v.x-v.x/v.a;                                      /* 第一天用后：整数 */
  while((day1+v.b)%v.c!==0)v.b++;                            /* 微调加水量使下一步整除 */
  v.left1=day1+v.b;                                          /* 加入后：整数 */
  v.left=v.left1-v.left1/v.c;                                /* 第二天用后：整数 */
 },
 bonus:true,
 q:'一个水池原来装满了水。第一天用去了全部水量的 1/#a#，随后又向水池加入 #b# 升水。第二天用去了此时水池中水量的 1/#c#，最后还剩 #left# 升水。问：水池原来装有多少升水？{{0}} 升',
 a:function(v){return v.x;},
 h:'从最后剩下的水量倒着往前推。',
 e:function(v){return '第二天用前有 '+v.left+' ÷ (1−1/'+v.c+') = '+v.left1+' 升；第一天用后有 '+v.left1+' − '+v.b+' = '+(v.left1-v.b)+' 升；原来有 '+(v.left1-v.b)+' ÷ (1−1/'+v.a+') = '+v.x+' 升';},
 fig:function(v){return svg(260,90,'<rect x="90" y="16" width="80" height="56" rx="6" fill="rgba(120,220,255,.3)" stroke="#78dcff" stroke-width="2"/>'+lab(130,52,'水池',16,'#243049')+lab(130,86,'现存 '+v.left+' 升，倒推原来',12));}
}];

  window.QSDATA.ADV={g12:g12,g34:g34,g56:g56};
  function make(g){
    var arr=window.QSDATA.ADV[g]||[];if(!arr.length)return null;
    var t=arr[Math.floor(Math.random()*arr.length)],v={},k,pool;
    for(k in t.v){pool=t.v[k];v[k]=pool[Math.floor(Math.random()*pool.length)];}
    if(t.fix)t.fix(v);
    var q=t.q.replace(/#(\w+)#/g,function(m,key){return v[key]!==undefined?v[key]:m;});
    return {q:q,a:t.a(v),h:typeof t.h==='function'?t.h(v):t.h,e:typeof t.e==='function'?t.e(v):t.e,fig:t.fig?t.fig(v):'',bonus:!!t.bonus,validate:t.validate?t.validate(v):null};
  }
  window.ADV_MAKE=make;
})();
