import { chromium } from '@playwright/test';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function captureScreenshots() {
  // Create screenshots directory
  const screenshotsDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1920, height: 1080 }
  });

  try {
    console.log('🎬 Navigating to website...');
    await page.goto('http://localhost:5177', { waitUntil: 'networkidle' });

    // Wait for initial animations
    await page.waitForTimeout(2000);

    console.log('📸 Capturing full page screenshot...');
    await page.screenshot({
      path: path.join(screenshotsDir, 'full-page.png'),
      fullPage: true
    });

    console.log('📸 Capturing Hero section...');
    await page.screenshot({
      path: path.join(screenshotsDir, '01-hero.png'),
      clip: { x: 0, y: 0, width: 1920, height: 1080 }
    });

    console.log('📸 Scrolling and capturing About section...');
    await page.evaluate(() => {
      document.getElementById('chi-siamo')?.scrollIntoView({ behavior: 'smooth' });
    });
    await page.waitForTimeout(1000);
    const aboutSection = await page.locator('#chi-siamo').boundingBox();
    if (aboutSection) {
      await page.screenshot({
        path: path.join(screenshotsDir, '02-about.png'),
        clip: {
          x: 0,
          y: aboutSection.y - 100,
          width: 1920,
          height: Math.min(aboutSection.height + 200, 1080)
        }
      });
    }

    console.log('📸 Capturing Services section...');
    await page.evaluate(() => {
      document.getElementById('servizi')?.scrollIntoView({ behavior: 'smooth' });
    });
    await page.waitForTimeout(1500); // Wait for scroll animations
    const servicesSection = await page.locator('#servizi').boundingBox();
    if (servicesSection) {
      await page.screenshot({
        path: path.join(screenshotsDir, '03-services.png'),
        clip: {
          x: 0,
          y: servicesSection.y - 100,
          width: 1920,
          height: Math.min(1400, 1080)
        }
      });
    }

    // Capture mobile viewport
    console.log('📱 Capturing mobile view...');
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('http://localhost:5177', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);

    await page.screenshot({
      path: path.join(screenshotsDir, 'mobile-hero.png'),
      fullPage: false
    });

    console.log('✅ Screenshots captured successfully!');
    console.log(`📁 Saved to: ${screenshotsDir}`);

  } catch (error) {
    console.error('❌ Error capturing screenshots:', error);
  } finally {
    await browser.close();
  }
}

captureScreenshots();
