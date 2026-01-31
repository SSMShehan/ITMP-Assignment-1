// @ts-check
import { test, expect } from '@playwright/test';

// --- START OF INDIVIDUAL TEST CASES ---

test('Pos_Fun_01 - Simple present tense sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('minissu vaeda karanavaa.', { delay: 100 });
  await expect(page.getByText('මිනිස්සු වැඩ කරනවා.')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_03 - Complex sentence with logic', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('adha vaessa nisaa api cricket gaehuvee naehae.', { delay: 100 });
  await expect(page.getByText('අද වැස්ස නිසා අපි cricket ගැහුවේ නැහැ.')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_04 - Interrogative question', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('dhaen velaava kiiyadha?', { delay: 100 });
  await expect(page.getByText('දැන් වෙලාව කීයද?')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_05 - Imperative command', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('karuNaakaralaa paevaethva thiyanna.', { delay: 100 });
  await expect(page.getByText('කරුණාකරලා පැවැත්ව තියන්න.')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_06 - Continuous tense', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('mama vaeda karanavaa.', { delay: 100 });
  await expect(page.getByText('මම වැඩ කරනවා.')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_07 - Greeting', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('suBha udhaeesanak!', { delay: 100 });
  await expect(page.getByText('සුභ උදෑසනක්!')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_08 - Informal request', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('machan, mata podi udhavvak oonee.', { delay: 100 });
  await expect(page.getByText('මචන්, මට පොඩි උදව්වක් ඕනේ.')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_09 - Negative command', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('ethanata yanna epaa.', { delay: 100 });
  await expect(page.getByText('එතනට යන්න එපා.')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_10 - Physical state', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('mata tikak mahansiyi.', { delay: 100 });
  await expect(page.getByText('මට ටිකක් මහන්සියි.')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_11 - Strong agreement', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('anivaaryayenma, api eeka karamu.', { delay: 100 });
  await expect(page.getByText('අනිවාර්යයෙන්ම, අපි ඒක කරමු.')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_12 - Technical mixing', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('magee laptop eka slow velaa.', { delay: 100 });
  await expect(page.getByText('මගේ laptop එක slow වෙලා.')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_13 - Acronym usage', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('oyaagee NIC eka gennadha?', { delay: 100 });
  await expect(page.getByText('ඔයාගේ NIC එක ගෙන්නද?')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_14 - Currency formatting', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('mata Rs. 1500 k laebunaa.', { delay: 100 });
  await expect(page.getByText('මට Rs. 1500 ක් ලැබුනා.')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_15 - Time format', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('bus eka ennee 10.30 ta.', { delay: 100 });
  await expect(page.getByText('bus එක එන්නේ 10.30 ට.')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_16 - Date format', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('api 2026-02-01 venidhaa hamuvemu.', { delay: 100 });
  await expect(page.getByText('අපි 2026-02-01 වෙනිදා හමුවෙමු.')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_17 - Spacing check', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('mama   gedhara   yanavaa.', { delay: 100 });
  await expect(page.getByText('මම   ගෙදර   යනවා.')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_18 - Boundary check', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('mama', { delay: 100 });
  await expect(page.getByText('මම')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_19 - Lengthy complex sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('adha university ekee lectures godak thiyenavaa, eka nisaa mama gedhara ennee parakku velaa.', { delay: 100 });
  await expect(page.getByText('අද university එකේ lectures ගොඩක් තියෙනවා, එක නිසා මම ගෙදර එන්නේ පරක්කු වෙලා.')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_20 - Multi-line handling', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('badu list eka:\n1. paan\n2. kiri\n3. siini', { delay: 100 });
  await expect(page.getByText('බඩු list එක:\n1. පාන්\n2. කිරි\n3. සීනි')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_21 - Multiple full sentences', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('mama gedhara yanavaa. mata vaeda godak thiyenavaa. heta api passee kathaa karamu.', { delay: 100 });
  await expect(page.getByText('මම ගෙදර යනවා. මට වැඩ ගොඩක් තියෙනවා. හෙට අපි පස්සේ කතා කරමු.')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_22 - Formal technical terms', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('ratee aarThika prathisaaDhana samasamaya godak samBhaavanaa thiyenavaa.', { delay: 100 });
  await expect(page.getByText('රටේ ආර්ථික ප්‍රතිසාධන සමසමය ගොඩක් සම්භාවනා තියෙනවා.')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_24 - Conversation starter', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('kohomadha oyaata?', { delay: 100 });
  await expect(page.getByText('කොහොමද ඔයාට?')).toBeVisible({ timeout: 10000 });
});

test('Pos_UI_25 - Minimum word', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('hari', { delay: 100 });
  await expect(page.getByText('හරි')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_26 - Evening greeting', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('suba raathriyak!', { delay: 100 });
  await expect(page.getByText('සුබ රාත්‍රියක්!')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_27 - Compound sentence with comma', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('mama gedhara yanavaa, mata vaeda thiyenavaa.', { delay: 100 });
  await expect(page.getByText('මම ගෙදර යනවා, මට වැඩ තියෙනවා.')).toBeVisible({ timeout: 10000 });
});

test('Pos_Fun_28 - Date with numbers', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('api 02 venidhaa hamuvemu.', { delay: 100 });
  await expect(page.getByText('අපි 02 වෙනිදා හමුවෙමු.')).toBeVisible({ timeout: 10000 });
});

test('Neg_Fun_01 - Special characters', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('m@m@ g3d@r@ y@n@v@', { delay: 100 });
  await expect(page.getByText('m@m@ g3d@r@ y@n@v@')).toBeVisible({ timeout: 10000 });
});

test('Neg_Fun_02 - No spaces', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('mamabathkanava', { delay: 100 });
  await expect(page.getByText('mamabathkanava')).toBeVisible({ timeout: 10000 });
});

test('Neg_Fun_03 - URL handling', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('https://www.google.com', { delay: 100 });
  await expect(page.getByText('https://www.google.com')).toBeVisible({ timeout: 10000 });
});

test('Neg_Fun_04 - Equation handling', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('2x + 3y = 10', { delay: 100 });
  await expect(page.getByText('2x + 3y = 10')).toBeVisible({ timeout: 10000 });
});

test('Neg_Fun_05 - Email handling', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('test_user@gmail.com', { delay: 100 });
  await expect(page.getByText('ටෙස්ට්_යුසර්@ජීමේල්.කොම්')).toBeVisible({ timeout: 10000 });
});

test('Neg_Fun_06 - English slang conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('gm', { delay: 100 });
  await expect(page.getByText('සුභ උදෑසනක්')).toBeVisible({ timeout: 10000 });
});

test('Neg_Fun_07 - Space before period', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('mama station ekata yanavaa .', { delay: 100 });
  await expect(page.getByText('මම ස්ටේෂන් එකට යනවා.')).toBeVisible({ timeout: 10000 });
});

test('Neg_Fun_08 - Phonetic English response', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('thank you', { delay: 100 });
  await expect(page.getByText('තැන්ක් යූ')).toBeVisible({ timeout: 10000 });
});

test('Neg_Fun_09 - Single character phonetic', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('a', { delay: 100 });
  await expect(page.getByText('අ')).toBeVisible({ timeout: 10000 });
});

test('Neg_Fun_10 - Emoji handling', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('adarei ❤️❤️❤️', { delay: 100 });
  await expect(page.getByText('අදරේ ❤️❤️❤️')).toBeVisible({ timeout: 10000 });
});

test('Neg_Fun_11 - Conjunction usage', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.type('nangii paadam karanavaa namuth malli sellam karanavaa.', { delay: 100 });
  await expect(page.getByText('නංගි පාඩම් කරනවා නමුත් මල්ලි සෙල්ලම් කරනවා.')).toBeVisible({ timeout: 10000 });
});

// --- END OF TEST CASES ---