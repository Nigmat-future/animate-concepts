const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const page=await browser.newPage({reducedMotion:'reduce',viewport:{width:390,height:844}})
  page.setDefaultTimeout(3000)
  await page.goto(pathToFileURL('skills/animate-concepts/assets/index.html').href)
  const seek=value=>page.locator('#time').evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input'))},value)
  const frame=()=>page.locator('#scene').textContent()
  await seek(12000)
  for(const [mode,n] of [['on',4],['off',1],['absent',0]]){
   await page.click('#'+mode)
   assert((await frame()).includes('已启动 '+n+' 次'))
  }
  await page.click('#on')
  await seek(5500)
  await page.click('#second')
  await page.waitForSelector('text=Cohesin',{state:'attached'})
  let previous=Infinity
  for(const time of [0,6000,12000]){
   await seek(time)
   const distance=parseInt((await frame()).match(/\d+%/)[0])
   assert(distance>0 && distance<previous)
   previous=distance
  }
  await page.click('#play')
  await page.waitForFunction(()=>+document.querySelector('#time').value<12000)
  await page.click('#reset')
  assert.equal(await page.inputValue('#time'),'0')
  console.log('OK')
 }finally{await browser.close()}
})()
