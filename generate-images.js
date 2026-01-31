#!/usr/bin/env node

/**
 * 批量生成商务图片 - Seedream 4.5
 * 模型: doubao-seedream-4-5-251128
 */

const fs = require('fs');
const path = require('path');

const API_KEY = "df0af5fc-1f1c-4bc9-9778-d2165fb0e8dd";
const API_URL = "https://ark.cn-beijing.volces.com/api/v3/images/generations";
const OUTPUT_DIR = "/Users/brand/.openclaw/workspace/fesco-website/images";

const IMAGES_TO_GENERATE = [
    {
        name: "team-meeting.jpg",
        prompt: "商务会议场景，团队协作，多元化团队，白领人士围坐在会议桌旁，现代办公室，专业摄影，高清"
    },
    {
        name: "office.jpg",
        prompt: "现代办公室内景，明亮舒适的商务办公环境，现代简约设计，专业摄影，高清，商务氛围"
    },
    {
        name: "diversity-team.jpg",
        prompt: "多元化商务团队，职场人士，协作交流，现代企业氛围，专业摄影，高清，商务正装"
    },
    {
        name: "news-1.jpg",
        prompt: "现代企业办公室场景，商务洽谈区，简约大气，专业摄影，高清"
    },
    {
        name: "news-2.jpg",
        prompt: "企业表彰大会舞台，红毯，灯光秀，颁奖典礼，专业摄影，高清"
    }
];

async function generateImage(imageConfig) {
    console.log(`\n🎨 生成图片: ${imageConfig.name}`);
    
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: "doubao-seedream-4-5-251128",
                prompt: imageConfig.prompt,
                sequential_image_generation: "disabled",
                response_format: "url",
                size: "2K",
                stream: false,
                watermark: true
            })
        });
        
        const data = await response.json();
        
        if (data.data && data.data[0] && data.data[0].url) {
            console.log(`✅ 成功获取图片URL`);
            return data.data[0].url;
        } else {
            console.log(`❌ 失败: ${JSON.stringify(data)}`);
            return null;
        }
    } catch (error) {
        console.log(`❌ 错误: ${error.message}`);
        return null;
    }
}

async function downloadImage(url, outputPath) {
    console.log(`📥 下载图片到: ${outputPath}`);
    
    try {
        const response = await fetch(url);
        const buffer = await response.arrayBuffer();
        fs.writeFileSync(outputPath, Buffer.from(buffer));
        console.log(`✅ 下载完成 (${(fs.statSync(outputPath).size / 1024).toFixed(0)}KB)`);
        return true;
    } catch (error) {
        console.log(`❌ 下载失败: ${error.message}`);
        return false;
    }
}

async function generateAll() {
    console.log("🚀 开始批量生成商务图片...\n");
    
    for (const imageConfig of IMAGES_TO_GENERATE) {
        const outputPath = path.join(OUTPUT_DIR, imageConfig.name);
        
        // 生成图片
        const url = await generateImage(imageConfig);
        
        if (url) {
            // 下载图片
            await downloadImage(url, outputPath);
        }
        
        // 等待2秒再生成下一张
        await new Promise(resolve => setTimeout(resolve, 2000));
    }
    
    console.log("\n🎉 所有图片生成完成！");
}

generateAll();
