/* 知识星空 · 判断题池（数学一·二年级）。B档：工厂注入，保留同名对象以维持 _all 自引用 */
window.QSBank = window.QSBank || {};
window.QSBank.judge12 = function (U) {
  var TQ=U.TQ, pick=U.pick, rndInt=U.rndInt, koujue=U.koujue;
var JUDGE12={
 place:[
  function(){var n=rndInt(2,9);return TQ('一个两位数，十位上是 '+n+'，个位上是 5，这个数是 '+n+'5',true,'按数位写数。','这个数是 '+n+'5');},
  function(){return TQ('88 里面的两个 8 表示的意义相同',false,'看它们分别在什么数位。','十位上的 8 表示 8 个十，个位上的 8 表示 8 个一');}
 ],
 make10:[
  function(){var n=rndInt(6,9),m=rndInt(11-n,9);return TQ(n+' + '+m+' = '+(n+m)+'，计算时把 '+m+' 拆成 '+(10-n)+' 和 '+(n+m-10)+' 先凑十',true,'凑十法。',n+' + '+m+' = 10 + '+(n+m-10)+' = '+(n+m));},
  function(){return TQ('8 + 7 的和不满十，不用向十位进位',false,'算一算 8 + 7。','8 + 7 = 15，满十要进 1');}
 ],
 numline:[
  function(){return TQ('在数轴上，越往右的数越大',true,'数轴从左到右变大。','右边的数总比左边大');},
  function(){return TQ('从 20 往左跳 5 格到 25',false,'往左是减法。','20 − 5 = 15，不是 25');}
 ],
 mul:[
  function(){var r=rndInt(2,9),c=rndInt(2,9);return TQ(r+' 个 '+c+' 相加可以写成 '+r+' × '+c,true,'求几个相同加数的和用乘法。',r+' 个 '+c+' 相加 = '+r+' × '+c);},
  function(){return TQ('3 × 5 和 5 × 3 表示的意义完全相同',false,'积相同，意义不同。','3 × 5 表示 3 个 5，5 × 3 表示 5 个 3');}
 ],
 koujue:[
  function(){return TQ('口诀“三四十二”可以计算 3 × 4 和 4 × 3',true,'一句口诀一般能算两道乘法。','3 × 4 = 12，4 × 3 = 12');},
  function(){return TQ('一句乘法口诀一定能算出两道不同的乘法算式',false,'想“一一得一”。','像“一一得一”只能算一道');}
 ],
 div:[
  function(){var g=rndInt(2,9),k=rndInt(2,9);return TQ('把 '+(g*k)+' 个苹果平均分成 '+g+' 份，每份 '+k+' 个',true,'平均分用除法。',(g*k)+' ÷ '+g+' = '+k);},
  function(){return TQ('在除法算式里，除数可以是 0',false,'0 不能作除数。','除数不能为 0');}
 ],
 rem:[
  function(){return TQ('在有余数的除法里，余数一定要比除数小',true,'这是余数的性质。','余数必须小于除数');},
  function(){return TQ('17 ÷ 5 = 3 …… 2 中，余数 2 比除数 5 大',false,'比较 2 和 5。','2 < 5，余数比除数小');}
 ],
 clock:[
  function(){return TQ('钟面上分针走一圈是 60 分钟',true,'一圈 12 大格，每大格 5 分。','12 × 5 = 60（分）');},
  function(){return TQ('钟面上时针走一大格是 1 分钟',false,'时针走一大格是 1 小时。','时针走 1 大格 = 1 小时');}
 ],
 length:[
  function(){var m=rndInt(1,9);return TQ(m+' 米 = '+(m*100)+' 厘米',true,'1 米 = 100 厘米。',m+' 米 = '+(m*100)+' 厘米');},
  function(){return TQ('一支铅笔长约 18 米',false,'铅笔很短，用厘米。','一支铅笔约 18 厘米');}
 ],
 shape:[
  function(){return TQ('长方形有 4 条边、4 个直角',true,'回忆长方形特征。','长方形四边、四角都是直角');},
  function(){return TQ('圆有 4 条边',false,'圆的边是曲线。','圆没有直的边');}
 ],
 angle:[
  function(){return TQ('直角比锐角大',true,'锐角小于 90°，直角等于 90°。','90° > 锐角');},
  function(){return TQ('角的两条边画得越长，角就越大',false,'角的大小与边的长短无关。','角的大小只看张开程度');}
 ],
 money:[
  function(){var y=rndInt(1,9);return TQ(y+' 元 = '+(y*10)+' 角',true,'1 元 = 10 角。',y+' 元 = '+(y*10)+' 角');},
  function(){return TQ('1 角 = 100 分',false,'1 角 = 10 分。','1 角 = 10 分，1 元 = 100 分');}
 ],
 seq:[
  function(){var a=rndInt(2,6);return TQ('数列 '+a+'、'+(a+2)+'、'+(a+4)+'、'+(a+6)+' 的下一个数是 '+(a+8),true,'每次加 2。','下一个 = '+(a+8));},
  function(){return TQ('找规律时只需要看第一个数',false,'要看相邻数的变化。','要看每两个数之间怎么变');}
 ],
 abacus:[
  function(){return TQ('算盘上，个位上的一颗下珠表示 1',true,'下珠每颗表示 1。','个位下珠一颗 = 1');},
  function(){return TQ('算盘只能表示两位数',false,'算盘有很多档。','算盘能表示多位数');}
 ],
 _all:function(){var all=[],k;for(k in JUDGE12){if(k!=='_all')all=all.concat(JUDGE12[k]);}return pick(all)();}
};
  return JUDGE12;
};
