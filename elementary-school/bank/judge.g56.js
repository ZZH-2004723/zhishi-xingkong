/* 知识星空 · 判断题池（数学五·六年级）。B档：工厂注入，保留同名对象以维持 _all 自引用 */
window.QSBank = window.QSBank || {};
window.QSBank.judge56 = function (U) {
  var TQ=U.TQ, pick=U.pick, rndInt=U.rndInt, koujue=U.koujue;
var JUDGE56={
 frac2:[
  function(){var b=rndInt(5,9),a=rndInt(1,b-2),c=rndInt(1,b-a-1);return TQ(a+'/'+b+' + '+c+'/'+b+' = '+(a+c)+'/'+b,true,'同分母相加，分母不变。',a+'/'+b+' + '+c+'/'+b+' = '+(a+c)+'/'+b);},
  function(){return TQ('异分母分数可以直接把分子、分母分别相加',false,'要先通分。','先通分再相加');}
 ],
 fracmul:[
  function(){return TQ('一个数除以 1/2 等于这个数乘 2',true,'除以分数 = 乘它的倒数。','1/2 的倒数是 2');},
  function(){return TQ('分数除法中，除以一个数等于乘这个数',false,'要乘这个数的倒数。','除以一个数是乘它的倒数');}
 ],
 ratio:[
  function(){return TQ('比的前项和后项同时乘同一个数（0 除外），比值不变',true,'比的基本性质。','比值不变');},
  function(){return TQ('比的后项可以是 0',false,'比的后项不能为 0。','后项相当于除数，不能为 0');}
 ],
 percent:[
  function(){return TQ('50% = 0.5',true,'百分数化小数。','50% = 50 ÷ 100 = 0.5');},
  function(){return TQ('百分数后面可以带单位名称',false,'百分数表示比例，不带单位。','百分数不能带单位');}
 ],
 neg:[
  function(){return TQ('−3 比 −5 大',true,'数轴上 −3 在 −5 右边。','−3 > −5');},
  function(){return TQ('负数都比 0 大',false,'负数都比 0 小。','负数 < 0 < 正数');}
 ],
 eq:[
  function(){var a=rndInt(2,15),x=rndInt(2,20);return TQ('方程 x + '+a+' = '+(x+a)+' 的解是 x = '+x,true,'两边减 '+a+'。','x = '+(x+a)+' − '+a+' = '+x);},
  function(){return TQ('等式两边同时除以 0，等式仍然成立',false,'不能除以 0。','除数不能为 0');}
 ],
 circle1:[
  function(){var r=rndInt(2,12);return TQ('半径 '+r+' 厘米的圆，直径是 '+(2*r)+' 厘米',true,'直径 = 半径 × 2。','d = 2 × '+r+' = '+(2*r));},
  function(){return TQ('圆心决定圆的大小',false,'圆心定位置，半径定大小。','半径决定圆的大小');}
 ],
 circle2:[
  function(){return TQ('圆的周长 C = πd',true,'圆周长公式。','C = π × d');},
  function(){return TQ('半径扩大 2 倍，圆的面积也扩大 2 倍',false,'面积扩大 2² = 4 倍。','面积扩大 4 倍');}
 ],
 cyl:[
  function(){return TQ('等底等高的圆柱体积是圆锥体积的 3 倍',true,'V柱 = 3 V锥。','圆柱体积 = 3 × 圆锥体积');},
  function(){return TQ('圆锥体积 = 底面积 × 高',false,'还要乘 1/3。','V锥 = ⅓Sh');}
 ],
 prop:[
  function(){return TQ('比例尺 1 : 100 表示图上 1 厘米相当于实际 100 厘米',true,'比例尺的含义。','图上 1 厘米 = 实际 100 厘米');},
  function(){return TQ('速度一定，路程和时间成反比例',false,'比值一定成正比例。','路程 ÷ 时间 = 速度（一定），成正比例');}
 ],
 lineg:[
  function(){return TQ('折线统计图能清楚看出数量的增减变化',true,'折线升降表示变化。','折线统计图看趋势');},
  function(){return TQ('要看出各部分占总数的百分比，用折线统计图最合适',false,'应用扇形统计图。','扇形统计图看部分与整体');}
 ],
 pie:[
  function(){return TQ('扇形统计图中，整个圆表示总数',true,'整个圆是 100%。','圆表示总数（100%）');},
  function(){return TQ('扇形统计图中各部分百分比之和可以大于 100%',false,'各部分之和正好是 100%。','百分比之和 = 100%');}
 ],
 coord:[
  function(){var x=rndInt(1,8),y=rndInt(1,6);return TQ('数对 ('+x+', '+y+') 表示第 '+x+' 列第 '+y+' 行',true,'先列后行。','第一个数是列，第二个是行');},
  function(){return TQ('数对 (2, 3) 和 (3, 2) 位置相同',false,'顺序不同位置不同。','(2,3) 是第 2 列第 3 行');}
 ],
 papp:[
  function(){var d=pick([60,70,80,90]);return TQ('打'+(d/10)+'折就是按原价的 '+d+'% 出售',true,'几折就是百分之几十。',(d/10)+'折 = '+d+'%');},
  function(){return TQ('打五折比打八折贵',false,'折数越小越便宜。','五折 = 50%，八折 = 80%，五折更便宜');}
 ],
 _all:function(){var all=[],k;for(k in JUDGE56){if(k!=='_all')all=all.concat(JUDGE56[k]);}return pick(all)();}
};
  return JUDGE56;
};
