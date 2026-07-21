import { writeFile, readFile } from "fs/promises";

async function manageFile() 
{
    let fileName = 'Demo.txt';
    let contentToWrite = 'Playwright Test was created specifically to accommodate the needs of end-to-end testing. Playwright supports all modern rendering engines including Chromium, WebKit, and Firefox. Test on Windows, Linux, and macOS, locally or on Cl, headless or headed with native mobile emulation of Google Chrome for Android and Mobile Safari.'

    await writeFile(fileName, contentToWrite, 'utf-8');

    let fileContent = await readFile(fileName, 'utf-8');

    if(fileContent.includes('headless')){
        console.log('Headless support confirmed.');
    }
    else{
        console.log('Headless support missing.');
    }
}

manageFile()