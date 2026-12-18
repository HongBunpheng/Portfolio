import { test,expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
test('real identity, selected work, and desktop visual',async({page})=>{
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
 await page.goto('/',{waitUntil:'networkidle'});await expect(page.getByRole('heading',{level:1})).toHaveText('Business clarity. Digital possibility.');
 await expect(page.getByRole('heading',{name:'Hong Bunpheng',exact:true})).toBeVisible();
 await expect(page.locator('.project-card')).toHaveCount(4);
 await expect(page.locator('body')).not.toContainText('Your professional story belongs here');
 await expect(page.getByRole('img',{name:'Profile photo placeholder'})).toBeVisible();
 mkdirSync('output',{recursive:true});await page.screenshot({path:'output/portfolio-desktop.png'});await page.screenshot({path:'output/portfolio-full.png',fullPage:true});
 expect(errors).toEqual([]);
});
test('archive filtering, search, original case study assets and CV',async({page,request})=>{
 await page.goto('/work');await expect(page.locator('.project-card')).toHaveCount(9);
 await page.getByRole('button',{name:'Project Management',exact:true}).click();await expect(page.locator('.project-card')).toHaveCount(2);
 await page.getByRole('button',{name:'All work 9',exact:true}).click();await page.getByRole('textbox',{name:'Search projects'}).fill('TripTrek');await expect(page.locator('.project-card')).toHaveCount(1);
 await page.getByRole('link',{name:'View TripTrek case study',exact:true}).click();
 await expect(page.getByRole('heading',{level:1})).toHaveText('TripTrek');await expect(page.getByRole('link',{name:'Laravel backend',exact:true})).toHaveAttribute('href','https://github.com/HongBunpheng/IP-II-project-Backend');
 await expect(page.locator('.gallery img')).toHaveCount(7);
});
test('mobile navigation, overflow, process, and theme',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/');
 await page.getByRole('button',{name:'Toggle navigation'}).click();await expect(page.getByRole('navigation',{name:'Main navigation'})).toBeVisible();await page.getByRole('button',{name:'Toggle navigation'}).click();
 await page.getByRole('button',{name:'Switch to dark theme'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');await page.getByRole('button',{name:'Switch to light theme'}).click();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.getByRole('tab',{name:'Understand',exact:true}).click();await page.getByRole('tab',{name:'Understand',exact:true}).press('ArrowRight');await expect(page.getByRole('tab',{name:'Define',exact:true})).toHaveAttribute('aria-selected','true');
 await page.getByRole('link',{name:'Hong Bunpheng home',exact:true}).click();await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:'output/portfolio-mobile.png'});
 await page.setViewportSize({width:320,height:740});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
test('professional overviews and an honest contact path',async({page})=>{
 await page.goto('/work/toyota-cambodia');await expect(page.getByRole('heading',{level:1})).toHaveText('Toyota Cambodia');await expect(page.getByRole('heading',{name:'The context'})).toBeVisible();
 await page.goto('/');await expect(page.getByRole('link',{name:'Instagram',exact:false})).toBeVisible();await page.getByText('Send a message by email').click();await expect(page.getByRole('button',{name:'Open email draft',exact:true})).toBeVisible();await expect(page.getByRole('link',{name:'hongbunpheng89@gmail.com',exact:true})).toHaveAttribute('href','mailto:hongbunpheng89@gmail.com');
});
