/* 知识星空 · 判断题池（数学三·四年级）。B档：工厂注入，保留同名对象以维持 _all 自引用 */
window.QSBank = window.QSBank || {};
window.QSBank.judge34 = function (U) {
  var TQ=U.TQ, pick=U.pick, rndInt=U.rndInt, koujue=U.koujue;
var JUDGE34={
 wanum:[
  function(){return TQ('从右边起，第四位是千位',true,'个、十、百、千。','第四位是千位');},
  function(){return TQ('3050 读作三千零五十',true,'中间连续 0 只读一个零。','3050 读作三千零五十');},
  function(){return TQ('一个数中间有两个 0，一定要读两个“零”',false,'连续的 0 只读一个。','中间连续的 0 只读一个零');}
 ],
 mult1:[
  function(){return TQ('两位数乘一位数，积一定是三位数',false,'举例 12 × 3 = 36。','12 × 3 = 36，积是两位数');},
  function(){return TQ('0 乘任何数都得 0',true,'0 的乘法。','0 × 任何数 = 0');},
  function(){return TQ('25 × 4 = 100',true,'25 × 4 是常用简算。','25 × 4 = 100');}
 ],
 mult2:[
  function(){return TQ('两位数乘两位数，积最少是三位数',true,'最小 10 × 10 = 100。','10 × 10 = 100（三位数）');},
  function(){return TQ('两位数乘两位数，积一定是四位数',false,'10 × 10 = 100 是三位数。','10 × 10 = 100');}
 ],
 div1:[
  function(){var b=rndInt(2,9),q=rndInt(12,99);return TQ('验算 '+(b*q)+' ÷ '+b+' = '+q+'，可以用 '+q+' × '+b,true,'商 × 除数 = 被除数。',q+' × '+b+' = '+(b*q));},
  function(){return TQ('0 ÷ 8 = 8',false,'0 除以任何非 0 数都得 0。','0 ÷ 8 = 0');}
 ],
 frac1:[
  function(){var d=rndInt(3,9);return TQ('把一个蛋糕平均分成 '+d+' 份，每份是它的 1/'+d,true,'平均分成几份，每份是几分之一。','每份是 1/'+d);},
  function(){return TQ('分母相同，分子大的分数反而小',false,'同分母，分子大的大。','分子大的分数大');}
 ],
 dec1:[
  function(){return TQ('0.5 元 = 5 角',true,'0.5 元就是 5 角。','0.5 × 10 = 5（角）');},
  function(){return TQ('1.2 米 = 1 米 2 厘米',false,'0.2 米 = 2 分米。','1.2 米 = 1 米 2 分米');}
 ],
 clock24:[
  function(){var h=rndInt(1,11);return TQ('下午 '+h+' 时用 24 时计时法是 '+(h+12)+' 时',true,'下午时刻加 12。',h+' + 12 = '+(h+12));},
  function(){return TQ('一天有 12 小时',false,'一天有 24 小时。','1 天 = 24 小时');}
 ],
 units2:[
  function(){var km=rndInt(2,9);return TQ(km+' 千米 = '+(km*1000)+' 米',true,'1 千米 = 1000 米。',km+' 千米 = '+(km*1000)+' 米');},
  function(){return TQ('1 吨 = 100 千克',false,'1 吨 = 1000 千克。','1 吨 = 1000 千克');}
 ],
 perim:[
  function(){var l=rndInt(5,12),w=rndInt(2,4);return TQ('长 '+l+' 厘米、宽 '+w+' 厘米的长方形，周长是 '+((l+w)*2)+' 厘米',true,'周长 =（长 + 宽）× 2。','('+l+'+'+w+')×2 = '+((l+w)*2));},
  function(){return TQ('面积相等的两个长方形，周长一定相等',false,'举反例：长 6 宽 1 与长 3 宽 2。','面积都是 6，周长分别是 14 和 10');}
 ],
 angle2:[
  function(){return TQ('直角 = 90°',true,'量角器上直角对应 90°。','直角是 90 度');},
  function(){return TQ('钝角比直角小',false,'钝角大于 90°。','钝角 > 90° > 锐角');}
 ],
 para:[
  function(){return TQ('在同一平面内，不相交的两条直线互相平行',true,'平行线永不相交。','互相平行');},
  function(){return TQ('相交的两条直线一定互相垂直',false,'只有交成直角才垂直。','相交成直角才垂直');}
 ],
 bar:[
  function(){return TQ('平均数 = 总数 ÷ 份数',true,'求平均数的方法。','平均数 = 总数 ÷ 份数');},
  function(){return TQ('平均数一定比这组数据中最大的数还大',false,'平均数在最大和最小之间。','平均数不超过最大数');}
 ],
 colloc:[
  function(){return TQ('3 件上装和 2 件裤子，一共有 5 种穿法',false,'3 × 2 = 6 种。','3 × 2 = 6（种）');},
  function(){return TQ('搭配时可以用乘法原理',true,'每一步的选择数相乘。','搭配数 = 各部分选择数相乘');}
 ],
 oplaw:[
  function(){var a=rndInt(2,12),b=rndInt(2,12);return TQ(a+' + '+b+' = '+b+' + '+a,true,'加法交换律。','加法交换律：a + b = b + a');},
  function(){return TQ('25 × 4 × 8 = 25 × 8 × 4 运用了乘法分配律',false,'这是乘法交换律。','交换因数位置是乘法交换律');},
  function(){var a=rndInt(2,9),b=rndInt(2,9),c=rndInt(2,9);return TQ('('+a+'+'+b+') × '+c+' = '+a+' × '+c+' + '+b+' × '+c,true,'乘法分配律。','两个加数都要乘 '+c);}
 ],
 _all:function(){var all=[],k;for(k in JUDGE34){if(k!=='_all')all=all.concat(JUDGE34[k]);}return pick(all)();}
};
  return JUDGE34;
};
