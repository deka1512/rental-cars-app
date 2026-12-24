import { configure } from 'quasar/wrappers'
export default configure(() => ({
  boot: [], css: ['app.scss'], extras: ['material-icons','material-icons-outlined'],
  build: { target:{browser:['es2022','chrome115','firefox115','safari15'],node:'node20'}, vueRouterMode:'history', typescript:{strict:true,vueShim:true} },
  devServer:{open:false,port:9000}, framework:{config:{brand:{primary:'#173B63',secondary:'#287C82',accent:'#D99A35',dark:'#172B40',positive:'#23865B',negative:'#C44848'}},plugins:['Dialog','Loading','Notify']},
  animations:[], ssr:{pwa:false}
}))